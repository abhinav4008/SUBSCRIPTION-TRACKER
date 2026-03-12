import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const initials = user?.name
        ? user.name
            .split(' ')
            .map((part) => part[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()
        : 'U';

    return (
        <header className="sticky top-0 z-20 border-b border-white/50 bg-white/70 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link to="/dashboard" className="text-3xl font-semibold tracking-tight text-ink sm:text-xl">
                    SubTrack
                </Link>

                <div className="relative">
                    <button
                        type="button"
                        onClick={() => setMenuOpen((current) => !current)}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white shadow-soft transition hover:scale-[1.03]"
                    >
                        {initials}
                    </button>

                    {menuOpen ? (
                        <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-soft">
                            <div className="rounded-xl px-3 py-2 text-sm text-slate-600">
                                <div className="font-medium text-ink">{user?.name}</div>
                                <div className="truncate text-xs">{user?.email}</div>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    onLogout();
                                }}
                                className="mt-1 w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                            >
                                Logout
                            </button>
                        </div>
                    ) : null}
                </div>
            </div>
        </header>
    );
};

export default Navbar;
