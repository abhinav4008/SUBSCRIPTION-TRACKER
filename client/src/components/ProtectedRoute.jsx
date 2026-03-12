import { Navigate, useLocation } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { loading, user } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center px-6">
                <div className="glass-panel rounded-3xl px-8 py-6 text-sm font-medium text-slate-600 shadow-soft">
                    Checking your session...
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
    }

    return children;
};

export default ProtectedRoute;
