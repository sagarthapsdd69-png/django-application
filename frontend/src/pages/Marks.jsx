import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const Marks = () => {
    const [marksList, setMarksList] = useState([]);

    useEffect(() => {
        fetchMarks();
    }, []);

    const fetchMarks = async () => {
        try {
            const res = await api.get('marks/');
            setMarksList(res.data);
        } catch (error) {
            toast.error('Failed to fetch marks');
        }
    };

    return (
        <div>
            <h2 className="mt-3 mb-4">Marks & Results</h2>
            <div className="card shadow-sm">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Subject</th>
                                <th>Student</th>
                                <th>Marks</th>
                                <th>Teacher</th>
                            </tr>
                        </thead>
                        <tbody>
                            {marksList.map(mark => (
                                <tr key={mark.id}>
                                    <td>{mark.subject}</td>
                                    <td>{mark.student_name}</td>
                                    <td><strong>{mark.marks}</strong></td>
                                    <td>{mark.teacher_name}</td>
                                </tr>
                            ))}
                            {marksList.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center">No marks found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Marks;
