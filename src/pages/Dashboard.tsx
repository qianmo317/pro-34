import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
} from '@mui/material';
import {
  Hotel,
  Person,
  EventAvailable,
  AttachMoney,
  MeetingRoom,
  Logout,
  ArrowUpward,
  ArrowDownward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useRoomsStore } from '@/store/roomsStore';
import { useBookingsStore } from '@/store/bookingsStore';
import { useStayStore } from '@/store/stayStore';
import { colors } from '@/theme/colors';
import { formatCurrency, formatDate, maskPhone } from '@/utils/formatters';
import { ROOM_STATUS_LABELS } from '@/utils/constants';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { rooms, getFloorStats } = useRoomsStore();
  const { bookings } = useBookingsStore();
  const { getAllActiveStays } = useStayStore();

  const totalRooms = rooms.length;
  const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
  const vacantRooms = rooms.filter((r) => r.status === 'vacant').length;
  const reservedRooms = rooms.filter((r) => r.status === 'reserved').length;
  const occupancyRate = totalRooms > 0 ? Math.round((occupiedRooms / totalRooms) * 100) : 0;

  const todayBookings = bookings.filter((b) => b.status === 'confirmed').length;
  const pendingBookings = bookings.filter((b) => b.status === 'pending').length;
  const activeStays = getAllActiveStays();
  const todayRevenue = activeStays.reduce((sum, s) => sum + (s.totalAmount || 0), 0) + 168000;

  const stats = [
    {
      label: '入住率',
      value: `${occupancyRate}%`,
      icon: Hotel,
      change: '+5.2%',
      trend: 'up',
      sublabel: `共 ${totalRooms} 间客房`,
    },
    {
      label: '在住客人',
      value: occupiedRooms.toString(),
      icon: Person,
      change: `空闲 ${vacantRooms} 间`,
      trend: 'neutral',
      sublabel: `已预订 ${reservedRooms} 间`,
    },
    {
      label: '今日预订',
      value: todayBookings.toString(),
      icon: EventAvailable,
      change: `待确认 ${pendingBookings}`,
      trend: 'up',
      sublabel: '本月 156 单',
    },
    {
      label: '今日营收',
      value: formatCurrency(todayRevenue),
      icon: AttachMoney,
      change: '+12.8%',
      trend: 'up',
      sublabel: '较昨日',
    },
  ];

  const recentBookings = bookings.slice(0, 5);
  const recentStays = activeStays.slice(0, 5);
  const floorStats = getFloorStats();

  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <Card
                sx={{
                  cursor: 'pointer',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    '& .stat-icon': {
                      transform: 'scale(1.1) rotate(5deg)',
                    },
                  },
                }}
                onClick={() => {
                  if (index === 0 || index === 1) navigate('/rooms');
                  if (index === 2) navigate('/bookings');
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box
                      className="stat-icon"
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        background: `linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(184,134,11,0.1) 100%)`,
                        border: `1px solid ${colors.gold[600]}`,
                        transition: 'all 0.4s ease',
                      }}
                    >
                      <Icon sx={{ color: colors.gold[300], fontSize: 28 }} />
                    </Box>
                    {stat.trend !== 'neutral' && (
                      <Chip
                        size="small"
                        icon={stat.trend === 'up' ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />}
                        label={stat.change}
                        sx={{
                          bgcolor: stat.trend === 'up' ? 'rgba(74,222,128,0.15)' : 'rgba(248,113,113,0.15)',
                          color: stat.trend === 'up' ? '#4ADE80' : '#F87171',
                          border: 'none',
                        }}
                      />
                    )}
                    {stat.trend === 'neutral' && (
                      <Typography variant="caption" sx={{ color: colors.gold[300] }}>
                        {stat.change}
                      </Typography>
                    )}
                  </Box>
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      background: `linear-gradient(135deg, ${colors.gold[200]}, ${colors.gold[500]})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 0.5,
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: colors.champagne, mb: 0.5 }}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                    {stat.sublabel}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent sx={{ p: 4 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: '"Cinzel", serif',
                    color: colors.gold[300],
                    letterSpacing: 1,
                  }}
                >
                  楼层房态分布
                </Typography>
              </Box>
              <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                {Object.entries(ROOM_STATUS_LABELS).map(([key, label]) => (
                  <Chip
                    key={key}
                    color={key as any}
                    label={label}
                    size="small"
                    variant="outlined"
                  />
                ))}
              </Box>

              <Grid container spacing={2}>
                {floorStats.map((floor) => (
                  <Grid item xs={12} sm={6} md={4} key={floor.floor}>
                    <Box
                      sx={{
                        p: 2.5,
                        border: `1px solid ${colors.gold[700]}`,
                        borderRadius: 2,
                        background: 'rgba(212,175,55,0.03)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'rgba(212,175,55,0.08)',
                          borderColor: colors.gold[500],
                        },
                      }}
                      onClick={() => navigate('/rooms')}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          fontFamily: '"Cinzel", serif',
                          color: colors.gold[300],
                          mb: 1.5,
                        }}
                      >
                        {floor.floor}F 楼层
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {Array.from({ length: floor.total }).map((_, i) => {
                          let status: 'vacant' | 'occupied' | 'reserved' | 'maintenance' | 'cleaning' = 'vacant';
                          if (i < floor.occupied) status = 'occupied';
                          else if (i < floor.occupied + floor.reserved) status = 'reserved';
                          else if (i < floor.occupied + floor.reserved + floor.cleaning) status = 'cleaning';
                          else if (i < floor.occupied + floor.reserved + floor.cleaning + floor.maintenance) status = 'maintenance';

                          const bgColors: Record<string, string> = {
                            vacant: '#0F5132',
                            occupied: '#7A1F1F',
                            reserved: '#B8860B',
                            maintenance: '#555555',
                            cleaning: '#1E4D6B',
                          };

                          return (
                            <Box
                              key={i}
                              sx={{
                                width: 20,
                                height: 20,
                                borderRadius: 0.5,
                                backgroundColor: bgColors[status],
                                opacity: 0.85,
                              }}
                            />
                          );
                        })}
                      </Box>
                      <Typography variant="caption" sx={{ color: colors.dark[200], mt: 1, display: 'block' }}>
                        空闲 {floor.vacant} / 入住 {floor.occupied} / 预订 {floor.reserved}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  letterSpacing: 1,
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <MeetingRoom sx={{ fontSize: 22 }} />
                今日入住
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 2 }} />
              <List sx={{ p: 0 }}>
                {recentStays.length === 0 && (
                  <Typography variant="body2" sx={{ color: colors.dark[200], textAlign: 'center', py: 3 }}>
                    暂无在住客人
                  </Typography>
                )}
                {recentStays.map((stay) => (
                  <ListItem
                    key={stay.id}
                    sx={{
                      px: 0,
                      py: 1.5,
                      borderBottom: `1px solid rgba(212,175,55,0.1)`,
                      '&:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                          color: colors.dark[900],
                          fontWeight: 600,
                          width: 36,
                          height: 36,
                          fontSize: '0.85rem',
                        }}
                      >
                        {stay.guestInfo.name.charAt(0)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ color: colors.ivory, fontWeight: 500 }}>
                          {stay.guestInfo.name} · {stay.roomNumber}房
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                          {maskPhone(stay.guestInfo.phone)}
                        </Typography>
                      }
                    />
                    <Chip
                      size="small"
                      color="occupied"
                      label="在住"
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  letterSpacing: 1,
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <EventAvailable sx={{ fontSize: 22 }} />
                最新预订
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 2 }} />
              <List sx={{ p: 0 }}>
                {recentBookings.map((booking) => (
                  <ListItem
                    key={booking.id}
                    sx={{
                      px: 0,
                      py: 1.5,
                      borderBottom: `1px solid rgba(212,175,55,0.1)`,
                      '&:last-child': { borderBottom: 'none' },
                      cursor: 'pointer',
                      '&:hover': { backgroundColor: 'rgba(212,175,55,0.03)' },
                    }}
                    onClick={() => navigate(`/bookings/${booking.id}`)}
                  >
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                          color: colors.dark[900],
                          fontWeight: 600,
                          width: 36,
                          height: 36,
                          fontSize: '0.85rem',
                        }}
                      >
                        {booking.guestInfo.name.charAt(0)}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={
                        <Typography variant="body2" sx={{ color: colors.ivory, fontWeight: 500 }}>
                          {booking.guestInfo.name} · {booking.roomTypeName}
                        </Typography>
                      }
                      secondary={
                        <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                          {formatDate(booking.checkInDate)} 入住
                        </Typography>
                      }
                    />
                    <Typography variant="caption" sx={{ color: colors.gold[400], fontFamily: '"Cinzel", serif' }}>
                      {formatCurrency(booking.totalPrice)}
                    </Typography>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
