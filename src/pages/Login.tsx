import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const login = useAuthStore(state => state.login);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(username, password);
            navigate('/my-learning');
        } catch (err) {
            setError('Invalid username or password.');
        }
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <div className="hero-content flex-col lg:flex-row-reverse">
                <div className="text-center lg:text-left">
                    <h1 className="text-5xl font-bold">Login now!</h1>
                    <p className="py-6">Access your courses and continue your learning journey.</p>
                </div>
                <div className="card flex-shrink-0 w-full max-w-sm shadow-2xl bg-base-100">
                    <form className="card-body" onSubmit={handleSubmit}>
                        {error && <div className="alert alert-error">{error}</div>}
                        <div className="form-control">
                            <label className="label"><span className="label-text">Username</span></label>
                            <input type="text" placeholder="username" className="input input-bordered" required
                                value={username} onChange={(e) => setUsername(e.target.value)} />
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text">Password</span></label>
                            <input type="password" placeholder="password" className="input input-bordered" required
                                value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <div className="form-control mt-6">
                            <button className="btn btn-primary" type="submit">Login</button>
                        </div>
                        <p className="text-sm text-center mt-4">
                            Don't have an account? <Link to="/register" className="link link-primary">Register here</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login; 
