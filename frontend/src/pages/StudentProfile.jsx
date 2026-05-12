import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

const StudentProfile = () => {
    const [student, setStudent] = useState(null);
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');
    const [profilePicture, setProfilePicture] = useState(null);
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('students/profile/');
            setStudent(res.data);
            setAddress(res.data.address || '');
            setPhone(res.data.phone || '');
            setProfilePicture(res.data.profile_picture);
        } catch (error) {
            toast.error('Unable to load profile.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!student) return;
        setSaving(true);

        try {
            const formData = new FormData();
            formData.append('address', address);
            formData.append('phone', phone);
            if (file) {
                formData.append('profile_picture', file);
            }

            await api.patch(`students/${student.id}/`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            toast.success('Profile updated successfully.');
            fetchProfile();
        } catch (error) {
            toast.error('Failed to update profile.');
        } finally {
            setSaving(false);
        }
    };

    if (!student) {
        return <p>Loading profile...</p>;
    }

    return (
        <div>
            <h2 className="mt-3 mb-4">My Student Profile</h2>
            <div className="row">
                <div className="col-lg-4 mb-3">
                    <div className="card shadow-sm text-center p-4">
                        {profilePicture ? (
                            <img
                                src={`http://localhost:8000${profilePicture}`}
                                alt="Profile"
                                className="rounded-circle mb-3"
                                width="160"
                                height="160"
                            />
                        ) : (
                            <div className="bg-secondary rounded-circle mx-auto mb-3" style={{ width: '160px', height: '160px' }} />
                        )}
                        <h5>{student.user_details.full_name}</h5>
                        <p className="text-muted mb-1">{student.user_details.email}</p>
                        <p className="text-muted">Class {student.class_name}</p>
                        <p className="text-muted">Roll No: {student.roll_number}</p>
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className="card shadow-sm p-4">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Address</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Phone</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Profile Picture</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="form-control"
                                    onChange={(e) => setFile(e.target.files[0])}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={saving}>
                                {saving ? 'Saving...' : 'Save Profile'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
