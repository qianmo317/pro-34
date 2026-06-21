import React from 'react';
import { Box, Toolbar } from '@mui/material';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { colors } from '@/theme/colors';

const drawerWidth = 260;

const pageTitles: Record<string, string> = {
  '/': '仪表盘',
  '/rooms': '客房状态看板',
  '/bookings': '预订管理',
  '/bookings/new': '新建预订',
  '/checkin': '入住登记',
  '/checkout': '退房结算',
};

export const AppLayout: React.FC = () => {
  const location = useLocation();

  const getTitle = () => {
    if (location.pathname.startsWith('/bookings/') && location.pathname !== '/bookings/new') {
      return '预订详情';
    }
    if (location.pathname.startsWith('/checkin/')) {
      return '入住登记';
    }
    if (location.pathname.startsWith('/checkout/')) {
      return '退房结算';
    }
    return pageTitles[location.pathname] || '皇家金殿酒店';
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: colors.dark[900] }}>
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, width: `calc(100% - ${drawerWidth}px)` }}>
        <Navbar title={getTitle()} />
        <Toolbar sx={{ minHeight: 72 }} />
        <Box
          sx={{
            p: 4,
            minHeight: 'calc(100vh - 72px)',
            background: `
              radial-gradient(ellipse at top left, rgba(212,175,55,0.05) 0%, transparent 50%),
              radial-gradient(ellipse at bottom right, rgba(212,175,55,0.03) 0%, transparent 50%),
              ${colors.dark[900]}
            `,
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AppLayout;
