import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Avatar,
} from '@mui/material';
import {
  ArrowBack,
  Person,
  Phone,
  Email,
  Badge,
  CalendarToday,
  Hotel,
  AttachMoney,
  Note,
  CheckCircle,
  MeetingRoom as CheckInIcon,
  Cancel,
  Edit as EditIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useBookingsStore } from '@/store/bookingsStore';
import { BookingStatus } from '@/types';
import { colors } from '@/theme/colors';
import { BOOKING_STATUS_LABELS } from '@/utils/constants';
import { formatCurrency, formatDate, formatDateTime, maskIdCard, maskPhone } from '@/utils/formatters';

export const BookingDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { getBookingById, cancelBooking, confirmBooking } = useBookingsStore();
  const booking = id ? getBookingById(id) : undefined;

  const statusChipColor = (status: BookingStatus) => {
    switch (status) {
      case 'pending': return 'reserved';
      case 'confirmed': return 'vacant';
      case 'checked-in': return 'occupied';
      case 'checked-out': return 'cleaning';
      case 'cancelled': return 'maintenance';
      default: return 'default';
    }
  };

  if (!booking) {
    return (
      <Box>
        <IconButton onClick={() => navigate('/bookings')} sx={{ color: colors.gold[400], mb: 2 }}>
          <ArrowBack />
        </IconButton>
        <Card>
          <CardContent sx={{ p: 6, textAlign: 'center' }}>
            <Typography variant="body1" sx={{ color: colors.dark[200], fontStyle: 'italic' }}>
              未找到该预订记录
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton
            onClick={() => navigate('/bookings')}
            sx={{ color: colors.gold[400], '&:hover': { bgcolor: 'rgba(212,175,55,0.1)' } }}
          >
            <ArrowBack />
          </IconButton>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 0.5 }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  letterSpacing: 1,
                }}
              >
                预订详情
              </Typography>
              <Chip
                label={BOOKING_STATUS_LABELS[booking.status]}
                color={statusChipColor(booking.status) as any}
                variant="outlined"
              />
            </Box>
            <Typography variant="body2" sx={{ color: colors.dark[200] }}>
              预订号：{booking.bookingNo}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          {(booking.status === 'pending' || booking.status === 'confirmed') && (
            <Button
              variant="gold-outlined"
              startIcon={<EditIcon />}
              onClick={() => navigate(`/bookings/${booking.id}/edit`)}
            >
              修改预订
            </Button>
          )}
          {booking.status === 'pending' && (
            <Button
              variant="gold"
              startIcon={<CheckCircle />}
              onClick={() => confirmBooking(booking.id)}
            >
              确认预订
            </Button>
          )}
          {(booking.status === 'pending' || booking.status === 'confirmed') && (
            <Button
              variant="gold-outlined"
              startIcon={<Cancel />}
              onClick={() => {
                cancelBooking(booking.id);
              }}
              sx={{ color: '#F87171', borderColor: '#F87171', '&:hover': { borderColor: '#F87171', bgcolor: 'rgba(248,113,113,0.1)' } }}
            >
              取消预订
            </Button>
          )}
          {booking.status === 'confirmed' && (
            <Button
              variant="gold"
              startIcon={<CheckInIcon />}
              onClick={() => navigate('/rooms')}
            >
              办理入住
            </Button>
          )}
        </Box>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Person sx={{ fontSize: 22 }} />
                客人信息
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Avatar
                  sx={{
                    width: 56,
                    height: 56,
                    fontSize: '1.5rem',
                    background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                    color: colors.dark[900],
                    fontWeight: 600,
                  }}
                >
                  {booking.guestInfo.name.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ color: colors.ivory }}>
                    {booking.guestInfo.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: colors.dark[200] }}>
                    {booking.guestInfo.nationality || '中国籍客人'}
                  </Typography>
                </Box>
              </Box>
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <Badge sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="证件号码"
                    secondary={maskIdCard(booking.guestInfo.idCard)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <Phone sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="联系电话"
                    secondary={maskPhone(booking.guestInfo.phone)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                {booking.guestInfo.email && (
                  <ListItem sx={{ px: 0, py: 1.5 }}>
                    <Email sx={{ color: colors.gold[400], mr: 2 }} />
                    <ListItemText
                      primary="电子邮箱"
                      secondary={booking.guestInfo.email}
                      sx={{
                        '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                        '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                      }}
                    />
                  </ListItem>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Hotel sx={{ fontSize: 22 }} />
                预订信息
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <Hotel sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="房型"
                    secondary={booking.roomTypeName}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <CalendarToday sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="入住日期"
                    secondary={formatDate(booking.checkInDate)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <CalendarToday sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="退房日期"
                    secondary={formatDate(booking.checkOutDate)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <Hotel sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="间夜数"
                    secondary={`${booking.nights} 晚`}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <AttachMoney sx={{ fontSize: 22 }} />
                费用信息
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <AttachMoney sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="房费总额"
                    secondary={
                      <Typography
                        sx={{
                          color: colors.gold[300],
                          fontFamily: '"Cinzel", serif',
                          fontSize: '1.1rem',
                        }}
                      >
                        {formatCurrency(booking.totalPrice)}
                      </Typography>
                    }
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                    }}
                  />
                </ListItem>
                {booking.deposit && (
                  <ListItem sx={{ px: 0, py: 1.5 }}>
                    <AttachMoney sx={{ color: colors.gold[400], mr: 2 }} />
                    <ListItemText
                      primary="已收押金"
                      secondary={formatCurrency(booking.deposit)}
                      sx={{
                        '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                        '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                      }}
                    />
                  </ListItem>
                )}
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <AttachMoney sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="支付方式"
                    secondary={booking.paymentMethod || '待支付'}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ mb: 3 }}>
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <Note sx={{ fontSize: 22 }} />
                其他信息
              </Typography>
              <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />
              <List sx={{ p: 0 }}>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <CalendarToday sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="创建时间"
                    secondary={formatDateTime(booking.createdAt)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0, py: 1.5 }}>
                  <CalendarToday sx={{ color: colors.gold[400], mr: 2 }} />
                  <ListItemText
                    primary="更新时间"
                    secondary={formatDateTime(booking.updatedAt)}
                    sx={{
                      '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                      '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '0.95rem' },
                    }}
                  />
                </ListItem>
                {booking.specialRequests && (
                  <ListItem sx={{ px: 0, py: 1.5, alignItems: 'flex-start' }}>
                    <Note sx={{ color: colors.gold[400], mr: 2, mt: 0.5 }} />
                    <ListItemText
                      primary="特殊要求"
                      secondary={booking.specialRequests}
                      sx={{
                        '& .MuiListItemText-primary': { color: colors.dark[200], fontSize: '0.85rem' },
                        '& .MuiListItemText-secondary': { color: colors.champagne, fontSize: '0.95rem', fontStyle: 'italic' },
                      }}
                    />
                  </ListItem>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BookingDetailPage;
