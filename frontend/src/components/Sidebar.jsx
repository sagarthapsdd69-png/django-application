import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role }) => {
    const location = useLocation();

    return (
        <nav id="sidebarMenu" className="col-md-3 col-lg-2 d-md-block bg-light sidebar collapse">
            <div className="position-sticky pt-3 sidebar-sticky">
                <ul className="nav flex-column">
                    <li className="nav-item">
                        <Link className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`} to="/dashboard">
                            Dashboard
                        </Link>
                    </li>
                    
                    {(role === 'admin' || role === 'teacher') && (
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname === '/students' ? 'active' : ''}`} to="/students">
                                Students
                            </Link>
                        </li>
                    )}

                    {role === 'admin' && (
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname === '/teachers' ? 'active' : ''}`} to="/teachers">
                                Teachers
                            </Link>
                        </li>
                    )}

                    <li className="nav-item">
                        <Link className={`nav-link ${location.pathname === '/attendance' ? 'active' : ''}`} to="/attendance">
                            Attendance
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className={`nav-link ${location.pathname === '/marks' ? 'active' : ''}`} to="/marks">
                            Marks
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link className={`nav-link ${location.pathname === '/chat' ? 'active' : ''}`} to="/chat">
                            Messages
                        </Link>
                    </li>

                    {role === 'student' && (
                        <li className="nav-item">
                            <Link className={`nav-link ${location.pathname === '/student-profile' ? 'active' : ''}`} to="/student-profile">
                                My Profile
                            </Link>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Sidebar;
