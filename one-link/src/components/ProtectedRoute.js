import React from 'react';
import { Navigate } from 'react-router-dom';
import useAuth from '../hook/useAuth';

const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>; // You can replace this with a loading spinner or any other loading indicator
    }

    if (!isAuthenticated) {
        return <Navigate to="assistant/login" />;
    }

    return children;
};

export default ProtectedRoute;