import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
} from '@mui/material';
import {
  Dashboard,
  Hotel,
  EventAvailable,
  Logout,
  Diamond,
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

const drawerWidth = 260;

const menuItems = [
  { path: '/', label: '仪表盘', icon: Dashboard },
  { path: '/rooms', label: '客房看板', icon: Hotel },
  { path: '/bookings', label: '预订管理', icon: EventAvailable },
];

export const Sidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();

  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
          background: `linear-gradient(180deg, ${colors.dark[800]} 0%, ${colors.dark[900]} 100%)`,
          borderRight: `1px solid ${colors.gold[700]}`,
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Box
        sx={{
          p: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          borderBottom: `1px solid ${colors.gold[700]}`,
        }}
      >
        <Diamond sx={{ fontSize: 40, color: colors.gold[400] }} />
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontFamily: '"Cinzel", serif',
              color: colors.gold[300],
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            ROYAL PALACE
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              color: colors.gold[200],
              fontStyle: 'italic',
              letterSpacing: 2,
            }}
          >
            皇家金殿酒店
          </Typography>
        </Box>
      </Box>

      <List sx={{ flex: 1, py: 2 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                selected={isActive}
                onClick={() => navigate(item.path)}
                sx={{
                  px: 3,
                  py: 1.5,
                  mx: 2,
                  my: 0.5,
                  borderRadius: 2,
                  transition: 'all 0.3s ease',
                  '&.Mui-selected': {
                    background: `linear-gradient(90deg, rgba(212,175,55,0.2) 0%, rgba(212,175,55,0.05) 100%)`,
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      left: -8,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 4,
                      height: 24,
                      borderRadius: 2,
                      background: `linear-gradient(180deg, ${colors.gold[300]}, ${colors.gold[600]})`,
                    },
                  },
                  '&:hover': {
                    backgroundColor: isActive
                      ? 'rgba(212,175,55,0.25)'
                      : 'rgba(212,175,55,0.08)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive ? colors.gold[400] : colors.gold[300],
                  }}
                >
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontFamily: '"Cinzel", serif',
                      fontSize: '0.95rem',
                      letterSpacing: 0.5,
                      color: isActive ? colors.gold[300] : colors.champagne,
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: colors.gold[700] }} />

      <Box sx={{ p: 2 }}>
        {user && (
          <Box sx={{ px: 2, py: 1.5, mb: 1 }}>
            <Typography
              variant="body2"
              sx={{ color: colors.gold[300], fontFamily: '"Cinzel", serif' }}
            >
              {user.name}
            </Typography>
            <Typography variant="caption" sx={{ color: colors.dark[200] }}>
              {user.role === 'admin'
                ? '系统管理员'
                : user.role === 'reception'
                ? '前台接待'
                : '部门经理'}
            </Typography>
          </Box>
        )}
        <ListItemButton
          onClick={logout}
          sx={{
            px: 2,
            py: 1.5,
            mx: 1,
            borderRadius: 2,
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: 'rgba(248,113,113,0.1)',
              '& .MuiListItemIcon-root, & .MuiListItemText-primary': {
                color: '#F87171',
              },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 40, color: colors.gold[300] }}>
            <Logout />
          </ListItemIcon>
          <ListItemText
            primary="退出登录"
            sx={{
              '& .MuiListItemText-primary': {
                fontFamily: '"Cinzel", serif',
                fontSize: '0.9rem',
                color: colors.champagne,
              },
            }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
