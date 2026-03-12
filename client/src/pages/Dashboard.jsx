import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import CreateSubscriptionModal from '../components/CreateSubscriptionModal';
import Navbar from '../components/Navbar';
import SubscriptionCard from '../components/SubscriptionCard';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
    const { logout, user } = useAuth();
    const [subscriptions, setSubscriptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const navigate = useNavigate();

    const fetchSubscriptions = async () => {
        try {
            setLoading(true);
            const { data } = await api.get('/subscriptions');
            setSubscriptions(data.subscriptions);
            setError('');
        } catch (requestError) {
            setError(requestError.response?.data?.message || 'Failed to load subscriptions');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubscriptions();
    }, []);

    const handleLogout = async () => {
        await logout();
        navigate('/auth', { replace: true });
    };

    const handleDelete = async (id) => {
        try {
            await api.delete(`/subscriptions/${id}`);
            setSubscriptions((current) => current.filter((subscription) => subscription._id !== id));
        } catch (requestError) {
            setError(requestError.response?.data?.message || 'Failed to delete subscription');
        }
    };

    const handleCreated = (subscription) => {
        setSubscriptions((current) => [subscription, ...current]);
    };

    return (
        <div className="min-h-screen">
            <Navbar user={user} onLogout={handleLogout} />

            <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
                <section className="glass-panel rounded-[2rem] border border-white/60 p-6 shadow-soft sm:p-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Dashboard</p>
                            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">My Subscriptions</h1>
                            <p className="mt-2 text-sm text-slate-500">
                                Welcome back, {user?.name?.split(' ')[0] || 'there'}. Keep recurring payments under control.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setModalOpen(true)}
                            className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5"
                        >
                            Create Subscription
                        </button>
                    </div>

                    {error ? <div className="mt-6 rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-600">{error}</div> : null}

                    {loading ? (
                        <div className="mt-8 rounded-3xl bg-white px-6 py-10 text-center text-sm text-slate-500 shadow-sm">
                            Loading subscriptions...
                        </div>
                    ) : subscriptions.length === 0 ? (
                        <div className="mt-8 rounded-3xl bg-white px-6 py-12 text-center shadow-sm">
                            <h2 className="text-xl font-semibold text-ink">No subscriptions yet</h2>
                            <p className="mt-2 text-sm text-slate-500">
                                Create your first subscription to start tracking recurring charges.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                            {subscriptions.map((subscription) => (
                                <SubscriptionCard
                                    key={subscription._id}
                                    subscription={subscription}
                                    onDelete={handleDelete}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </main>

            <CreateSubscriptionModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onCreated={handleCreated}
            />
        </div>
    );
};

export default Dashboard;