import { Link, Navigate } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center">
                <section className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                    <div>
                        <div className="inline-flex rounded-full border border-brand-100 bg-white/70 px-4 py-2 text-sm font-medium text-brand-700 shadow-soft">
                            Subscription Tracker Starter
                        </div>
                        <h1 className="mt-6 max-w-2xl text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
                            Keep recurring payments visible before they quietly pile up.
                        </h1>
                        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                            Track subscriptions, review billing amounts, and stay ahead of renewals with a clean dashboard and quick reminders.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                to="/auth"
                                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5"
                            >
                                Login / Register
                            </Link>
                            <Link
                                to="/about"
                                className="rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white"
                            >
                                About
                            </Link>
                        </div>
                    </div>

                    <div className="glass-panel rounded-[2rem] border border-white/60 p-6 shadow-soft sm:p-8">
                        <div className="grid gap-4">
                            {[
                                { name: 'Spotify', amount: '$9.99', reminder: '2 days before expiry' },
                                { name: 'Adobe Creative Cloud', amount: '$52.99', reminder: '5 days before expiry' },
                                { name: 'YouTube Premium', amount: '$13.99', reminder: '3 days before expiry' },
                            ].map((item) => (
                                <div key={item.name} className="rounded-3xl bg-white p-5 shadow-sm">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <div className="text-lg font-semibold text-ink">{item.name}</div>
                                            <div className="mt-1 text-sm text-slate-500">{item.reminder}</div>
                                        </div>
                                        <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
                                            {item.amount}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Home;
