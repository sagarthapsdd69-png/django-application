import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Attendance = () => {
    const [attendances, setAttendances] = useState([]);

    useEffect(() => {
        fetchAttendance();
    }, []);

    const fetchAttendance = async () => {
        try {
            const res = await api.get('attendance/');
            setAttendances(res.data);
        } catch (error) {
            toast.error('Failed to fetch attendance records');
        }
    };

    return (
        <div>
            <h2 className="mt-3 mb-4">Attendance Records</h2>
            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Student</th>
                                <th>Status</th>
                                <th>Teacher</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendances.map(att => (
                                <tr key={att.id}>
                                    <td>{att.date}</td>
                                    <td>{att.student_name}</td>
                                    <td>
                                        <span className={`badge ${att.status === 'Present' ? 'bg-success' : att.status === 'Absent' ? 'bg-danger' : 'bg-warning'}`}>
                                            {att.status}
                                        </span>
                                    </td>
                                    <td>{att.teacher_name}</td>
                                </tr>
                            ))}
                            {attendances.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center">No attendance records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
