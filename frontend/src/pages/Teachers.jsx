import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Teachers = () => {
    const [teachers, setTeachers] = useState([]);

    useEffect(() => {
        fetchTeachers();
    }, []);

    const fetchTeachers = async () => {
        try {
            const res = await api.get('teachers/');
            setTeachers(res.data);
        } catch (error) {
            toast.error('Failed to fetch teachers');
        }
    };

    return (
        <div>
            <h2 className="mt-3 mb-4">Teachers Management</h2>
            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Profile</th>
                                <th>Name</th>
                                <th>Subject</th>
                                <th>Qualification</th>
                                <th>Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teachers.map(teacher => (
                                <tr key={teacher.id}>
                                    <td>
                                        {teacher.profile_picture ? (
                                            <img src={`http://localhost:8000${teacher.profile_picture}`} alt="Profile" width="50" height="50" className="rounded-circle" />
                                        ) : (
                                            <div className="bg-secondary rounded-circle d-inline-block" style={{width: '50px', height: '50px'}}></div>
                                        )}
                                    </td>
                                    <td>{teacher.user_details?.full_name}</td>
                                    <td>{teacher.subject}</td>
                                    <td>{teacher.qualification}</td>
                                    <td>{teacher.phone}</td>
                                </tr>
                            ))}
                            {teachers.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center">No teachers found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Teachers;
