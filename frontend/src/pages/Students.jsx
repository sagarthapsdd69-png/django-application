import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Students = () => {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const res = await api.get('students/');
            setStudents(res.data);
        } catch (error) {
            toast.error('Failed to fetch students');
        }
    };

    return (
        <div>
            <h2 className="mt-3 mb-4">Students Management</h2>
            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Profile</th>
                                <th>Name</th>
                                <th>Class</th>
                                <th>Roll Number</th>
                                <th>Phone</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map(student => (
                                <tr key={student.id}>
                                    <td>
                                        {student.profile_picture ? (
                                            <img
                                                src={`http://localhost:8000${student.profile_picture}`}
                                                alt="Profile"
                                                width="50"
                                                height="50"
                                                className="rounded-circle"
                                            />
                                        ) : (
                                            <div className="bg-secondary rounded-circle" style={{ width: '50px', height: '50px' }} />
                                        )}
                                    </td>
                                    <td>{student.user_details?.full_name}</td>
                                    <td>{student.class_name}</td>
                                    <td>{student.roll_number}</td>
                                    <td>{student.phone}</td>
                                </tr>
                            ))}
                            {students.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center">No students found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Students;
