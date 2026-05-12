import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const VerifyOTP = () => {
    const [otp, setOtp] = useState('');
    const navigate = useNavigate();
    const email = localStorage.getItem('temp_email');

    useEffect(() => {
        if (!email) {
            navigate('/');
        }
    }, [email, navigate]);

    const handleVerify = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('accounts/verify-otp/', { email, otp_code: otp });
            localStorage.setItem('access_token', res.data.access);
            localStorage.setItem('refresh_token', res.data.refresh);
            localStorage.setItem('user_role', res.data.user.role);
            localStorage.setItem('user_id', res.data.user.id);
            localStorage.removeItem('temp_email');
            
            // Trigger storage event manually for App component update
            window.dispatchEvent(new Event('storage'));
            
            toast.success('Login successful!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.error || 'Invalid OTP');
        }
    };

    return (
        <div className="container mt-5 pt-5">
            <div className="row justify-content-center">
                <div className="col-md-6 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body">
                            <h3 className="text-center mb-4">Verify OTP</h3>
                            <p className="text-muted text-center">Enter the OTP sent to {email}</p>
                            <form onSubmit={handleVerify}>
                                <div className="mb-3">
                                    <label>OTP Code</label>
                                    <input 
                                        type="text" 
                                        className="form-control text-center" 
                                        maxLength="6"
                                        value={otp} 
                                        onChange={(e) => setOtp(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn btn-success w-100">Verify & Login</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerifyOTP;
