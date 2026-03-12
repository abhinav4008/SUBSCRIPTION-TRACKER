import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Auth = () => {
    const { login, register, user } = useAuth();
    const [mode, setMode] = useState('login');
    const [form, setForm] = useState({ email: '', name: '', password: '' });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (user) {
            navigate('/dashboard', { replace: true });
        }
    }, [navigate, user]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            if (mode === 'register') {
                await register(form);
            } else {
                await login({ email: form.email, password: form.password });
            }

            navigate(location.state?.from || '/dashboard', { replace: true });
        } catch (submitError) {
            setError(submitError.response?.data?.message || 'Unable to continue');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
            <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                <section className="hidden rounded-[2rem] bg-ink p-10 text-white shadow-soft lg:block">
                    <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
                        Welcome back
                    </div>
                    <h1 className="mt-6 text-4xl font-semibold tracking-tight">Track subscriptions without losing context.</h1>
                    <p className="mt-6 text-base leading-8 text-white/75">
                        Register or log in to manage recurring services, monitor billing dates, and keep your dashboard current.
                    </p>
                </section>

                <section className="glass-panel rounded-[2rem] border border-white/70 p-6 shadow-soft sm:p-8 lg:p-10">
                    <div className="flex rounded-full bg-slate-100 p-1">
                        {['login', 'register'].map((option) => (
                            <button
                                key={option}
                                type="button"
                                onClick={() => {
                                    setMode(option);
                                    setError('');
                                }}
                                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${mode === option ? 'bg-white text-ink shadow-sm' : 'text-slate-500'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>

                    <h2 className="mt-8 text-3xl font-semibold tracking-tight text-ink">
                        {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        {mode === 'login'
                            ? 'Use your email and password to reach the dashboard.'
                            : 'Register and you will be signed in immediately.'}
                    </p>

                    <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                        {mode === 'register' ? (
                            <label className="block">
                                <span className="mb-2 block text-sm font-medium text-slate-700">Name</span>
                                <input
                                    required
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                                    placeholder="Alex Johnson"
                                />
                            </label>
                        ) : null}

                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                            <input
                                required
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                                placeholder="you@example.com"
                            />
                        </label>

                        <label className="block">
                            <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                            <input
                                required
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500"
                                placeholder="Minimum 6 characters"
                            />
                        </label>

                        {error ? <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div> : null}

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {submitting ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
                        </button>
                    </form>

                    <div className="mt-6 text-sm text-slate-500">
                        Want to learn more first?{' '}
                        <Link to="/about" className="font-semibold text-brand-700">
                            Visit the about page
                        </Link>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Auth;
