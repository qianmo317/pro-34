import React from 'react';
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import LoginPage from '@/pages/Login';
import DashboardPage from '@/pages/Dashboard';
import RoomsBoardPage from '@/pages/RoomsBoard';
import BookingsPage from '@/pages/Bookings';
import BookingNewPage from '@/pages/BookingNew';
import BookingDetailPage from '@/pages/BookingDetail';
import CheckInPage from '@/pages/CheckIn';
import CheckOutPage from '@/pages/CheckOut';
import { useAuthStore } from '@/store/authStore';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};

const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '',
        element: <DashboardPage />,
      },
      {
        path: 'rooms',
        element: <RoomsBoardPage />,
      },
      {
        path: 'bookings',
        element: <BookingsPage />,
      },
      {
        path: 'bookings/new',
        element: <BookingNewPage />,
      },
      {
        path: 'bookings/:id',
        element: <BookingDetailPage />,
      },
      {
        path: 'bookings/:id/edit',
        element: <BookingNewPage />,
      },
      {
        path: 'checkin/:roomId',
        element: <CheckInPage />,
      },
      {
        path: 'checkout/:roomId',
        element: <CheckOutPage />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
