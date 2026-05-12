import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

const Chat = () => {
    const [users, setUsers] = useState([]);
    const [recipientId, setRecipientId] = useState('');
    const [messages, setMessages] = useState([]);
    const [body, setBody] = useState('');
    const [subject, setSubject] = useState('');
    const [loading, setLoading] = useState(false);
    const currentUserId = parseInt(localStorage.getItem('user_id') || '0', 10);

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {
        if (recipientId) {
            fetchMessages();
        } else {
            setMessages([]);
        }
    }, [recipientId]);

    const fetchUsers = async () => {
        try {
            const res = await api.get('accounts/users/');
            setUsers(res.data);
        } catch (error) {
            toast.error('Failed to load users for chat.');
        }
    };

    const fetchMessages = async () => {
        if (!recipientId) return;
        setLoading(true);
        try {
            const res = await api.get('accounts/messages/', { params: { recipient_id: recipientId } });
            setMessages(res.data);
        } catch (error) {
            toast.error('Failed to load messages.');
        } finally {
            setLoading(false);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!recipientId || !body.trim()) {
            toast.error('Select a recipient and enter a message.');
            return;
        }

        try {
            await api.post('accounts/messages/', {
                recipient_id: Number(recipientId),
                subject,
                body,
            });
            setBody('');
            setSubject('');
            fetchMessages();
        } catch (error) {
            toast.error('Failed to send message.');
        }
    };

    const selectedUser = users.find((user) => String(user.id) === String(recipientId));

    return (
        <div>
            <h2 className="mt-3 mb-4">Messages</h2>
            <div className="row">
                <div className="col-lg-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Choose a recipient</h5>
                            <select
                                className="form-select"
                                value={recipientId}
                                onChange={(e) => setRecipientId(e.target.value)}
                            >
                                <option value="">Select user</option>
                                {users.map((user) => (
                                    <option key={user.id} value={user.id}>
                                        {user.full_name} ({user.role})
                                    </option>
                                ))}
                            </select>
                            {selectedUser && (
                                <div className="mt-3">
                                    <p className="mb-1"><strong>Chatting with:</strong></p>
                                    <p className="mb-0">{selectedUser.full_name}</p>
                                    <p className="text-muted small">{selectedUser.email}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className="card shadow-sm h-100">
                        <div className="card-body d-flex flex-column">
                            <h5>Conversation</h5>
                            <div className="chat-window overflow-auto mb-3" style={{ maxHeight: '500px' }}>
                                {loading && <p>Loading messages...</p>}
                                {!loading && !recipientId && (
                                    <p className="text-muted">Select a user to view the conversation.</p>
                                )}
                                {!loading && recipientId && messages.length === 0 && (
                                    <p className="text-muted">No messages yet. Send the first note.</p>
                                )}
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`d-flex mb-3 ${message.sender.id === currentUserId ? 'justify-content-end' : 'justify-content-start'}`}
                                    >
                                        <div className={`p-3 rounded ${message.sender.id === currentUserId ? 'bg-primary text-white' : 'bg-light'}`} style={{ maxWidth: '75%' }}>
                                            {message.subject && <div className="fw-bold mb-1">{message.subject}</div>}
                                            <div>{message.body}</div>
                                            <div className="text-end text-muted small mt-2">{new Date(message.timestamp).toLocaleString()}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleSend} className="mt-auto">
                                <div className="mb-3">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Subject (optional)"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="Type your message here..."
                                        value={body}
                                        onChange={(e) => setBody(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn btn-success w-100">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chat;
