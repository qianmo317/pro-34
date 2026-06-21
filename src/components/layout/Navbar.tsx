import React from 'react';
import { AppBar, Toolbar, Box, Typography, IconButton, Badge } from '@mui/material';
import { Notifications, Search } from '@mui/icons-material';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { colors } from '@/theme/colors';

const drawerWidth = 260;

export const Navbar: React.FC<{ title: string }> = ({ title }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        ml: `${drawerWidth}px`,
        width: `calc(100% - ${drawerWidth}px) !important`,
        background: `linear-gradient(180deg, ${colors.dark[700]} 0%, ${colors.dark[800]} 100%)`,
        borderBottom: `1px solid ${colors.gold[700]}`,
        boxShadow: 'none',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ minHeight: 72, height: 72, px: 4, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Cinzel", serif',
            color: colors.gold[300],
            letterSpacing: 1,
            flex: 1,
            fontSize: '1.5rem',
            lineHeight: '72px',
            m: 0,
            p: 0,
            maxHeight: 72,
            overflow: 'hidden',
          }}
        >
          {title}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="body2"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              color: colors.champagne,
              fontStyle: 'italic',
              fontSize: '1.05rem',
            }}
          >
            {format(new Date(), 'yyyy年MM月dd日 EEEE', { locale: zhCN })}
          </Typography>

          <IconButton
            sx={{
              color: colors.gold[300],
              '&:hover': {
                backgroundColor: 'rgba(212,175,55,0.1)',
              },
            }}
          >
            <Search />
          </IconButton>

          <IconButton
            sx={{
              color: colors.gold[300],
              '&:hover': {
                backgroundColor: 'rgba(212,175,55,0.1)',
              },
            }}
          >
            <Badge badgeContent={3} color="error">
              <Notifications />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
