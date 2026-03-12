import { Link } from 'react-router-dom';

const About = () => {
    return (
        <main className="min-h-screen px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                <div className="glass-panel rounded-[2rem] border border-white/70 p-8 shadow-soft sm:p-12">
                    <div className="inline-flex rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                        About the app
                    </div>
                    <h1 className="mt-6 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                        A simple subscription tracker focused on the essentials.
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        This app helps users register, sign in securely with an HTTP-only JWT cookie, create subscriptions,
                        and review upcoming recurring charges from a private dashboard.
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-3xl bg-white p-5 shadow-sm">
                            <h2 className="text-lg font-semibold text-ink">Secure auth</h2>
                            <p className="mt-2 text-sm text-slate-500">JWT sessions are stored in an HTTP-only cookie.</p>
                        </div>
                        <div className="rounded-3xl bg-white p-5 shadow-sm">
                            <h2 className="text-lg font-semibold text-ink">Fast entry</h2>
                            <p className="mt-2 text-sm text-slate-500">Create subscriptions from a modal without leaving the dashboard.</p>
                        </div>
                        <div className="rounded-3xl bg-white p-5 shadow-sm">
                            <h2 className="text-lg font-semibold text-ink">Clear overview</h2>
                            <p className="mt-2 text-sm text-slate-500">Each card shows the amount, start date, and reminder window.</p>
                        </div>
                    </div>
                    <div className="mt-8">
                        <Link
                            to="/auth"
                            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5"
                        >
                            Get started
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default About;
