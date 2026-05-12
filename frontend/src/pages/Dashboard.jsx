import React, { useEffect, useState } from 'react';
import api from '../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState({});
    const role = localStorage.getItem('user_role');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('accounts/dashboard/');
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch dashboard stats', error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
                <h1 className="h2">Dashboard</h1>
            </div>
            
            <div className="row">
                {Object.entries(stats).map(([key, value]) => (
                    <div className="col-md-3 mb-4" key={key}>
                        <div className="card text-white bg-primary">
                            <div className="card-body">
                                <h5 className="card-title text-capitalize">{key.replace(/_/g, ' ')}</h5>
                                <h2 className="card-text">{value}</h2>
                            </div>
                        </div>
                    </div>
                ))}
                
                {Object.keys(stats).length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info">
                            Welcome to the School Management System. Profile details not fully setup yet.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
