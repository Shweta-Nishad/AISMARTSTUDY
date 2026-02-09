import React from 'react'

const ProtectedRoute = () => {
    const isAuthenticated = true; 
    const loading = false;
    if (!isAuthenticated) {
        return <div>Please log in to access this page.</div>;
    }
    if (loading) {
        return <div>Loading...</div>;
    }
  return isAuthenticated ? (
    <AppLayout>
        <Outlet />
    </AppLayout>
    ) : (
    <Navigate to="/login" replace />
  );
}

export default ProtectedRoute
