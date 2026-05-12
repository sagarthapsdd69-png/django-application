import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <nav className="navbar navbar-dark bg-dark sticky-top flex-md-nowrap p-0 shadow">
            <a className="navbar-brand col-md-3 col-lg-2 me-0 px-3" href="/dashboard">School System</a>
            <div className="navbar-nav">
                <div className="nav-item text-nowrap">
                    <button className="nav-link px-3 btn btn-link" onClick={handleLogout}>Sign out</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
