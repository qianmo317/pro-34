import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Divider,
  Avatar,
} from '@mui/material';
import {
  Search,
  Add,
  Visibility,
  Edit,
  Cancel,
  CheckCircle,
  CalendarToday,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useBookingsStore } from '@/store/bookingsStore';
import { BookingStatus } from '@/types';
import { colors } from '@/theme/colors';
import { BOOKING_STATUS_LABELS } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/formatters';

export const BookingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { bookings, searchBookings, cancelBooking, confirmBooking, getBookingsByStatus } = useBookingsStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | ''>('');

  const filteredBookings = searchQuery
    ? searchBookings(searchQuery)
    : statusFilter
    ? getBookingsByStatus(statusFilter)
    : bookings;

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

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: '"Cinzel", serif',
                  color: colors.gold[300],
                  letterSpacing: 1,
                  mb: 0.5,
                }}
              >
                预订管理
              </Typography>
              <Typography variant="body2" sx={{ color: colors.dark[200] }}>
                管理所有客房预订记录
              </Typography>
            </Box>
            <Button
              variant="gold"
              startIcon={<Add />}
              onClick={() => navigate('/bookings/new')}
            >
              新建预订
            </Button>
          </Box>

          <Divider sx={{ borderColor: colors.gold[700], mb: 3 }} />

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              placeholder="搜索预订号、客人姓名、电话..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ flex: 1, minWidth: 280 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: colors.gold[400] }} />
                  </InputAdornment>
                ),
              }}
            />
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>预订状态</InputLabel>
              <Select
                value={statusFilter}
                label="预订状态"
                onChange={(e) => setStatusFilter(e.target.value as BookingStatus | '')}
              >
                <MenuItem value="">全部状态</MenuItem>
                {Object.entries(BOOKING_STATUS_LABELS).map(([value, label]) => (
                  <MenuItem key={value} value={value}>
                    {label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>预订信息</TableCell>
                <TableCell>客人信息</TableCell>
                <TableCell>房型</TableCell>
                <TableCell>入住日期</TableCell>
                <TableCell>退房日期</TableCell>
                <TableCell>间夜</TableCell>
                <TableCell>金额</TableCell>
                <TableCell>状态</TableCell>
                <TableCell align="center">操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBookings.length === 0 && (
                <TableRow>
                  <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                    <Typography variant="body2" sx={{ color: colors.dark[200], fontStyle: 'italic' }}>
                      暂无预订记录
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
              {filteredBookings.map((booking) => (
                <TableRow
                  key={booking.id}
                  hover
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'rgba(212,175,55,0.03) !important',
                    },
                  }}
                  onClick={() => navigate(`/bookings/${booking.id}`)}
                >
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <CalendarToday sx={{ color: colors.gold[400], fontSize: 20 }} />
                      <Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: colors.gold[300],
                            fontFamily: '"Cinzel", serif',
                            fontWeight: 500,
                          }}
                        >
                          {booking.bookingNo}
                        </Typography>
                        <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                          {formatDate(booking.createdAt)}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar
                        sx={{
                          width: 32,
                          height: 32,
                          fontSize: '0.8rem',
                          background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                          color: colors.dark[900],
                          fontWeight: 600,
                        }}
                      >
                        {booking.guestInfo.name.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" sx={{ color: colors.ivory }}>
                          {booking.guestInfo.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                          {booking.guestInfo.phone}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: colors.champagne }}>
                      {booking.roomTypeName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: colors.ivory }}>
                      {formatDate(booking.checkInDate)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: colors.ivory }}>
                      {formatDate(booking.checkOutDate)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ color: colors.ivory }}>
                      {booking.nights} 晚
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        color: colors.gold[300],
                        fontFamily: '"Cinzel", serif',
                        fontWeight: 500,
                      }}
                    >
                      {formatCurrency(booking.totalPrice)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={BOOKING_STATUS_LABELS[booking.status]}
                      color={statusChipColor(booking.status) as any}
                      variant="outlined"
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center" onClick={(e) => e.stopPropagation()}>
                    <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'center' }}>
                      <IconButton
                        size="small"
                        sx={{ color: colors.gold[400], '&:hover': { bgcolor: 'rgba(212,175,55,0.1)' } }}
                        onClick={() => navigate(`/bookings/${booking.id}`)}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                      {booking.status === 'pending' && (
                        <IconButton
                          size="small"
                          sx={{ color: '#4ADE80', '&:hover': { bgcolor: 'rgba(74,222,128,0.1)' } }}
                          onClick={() => confirmBooking(booking.id)}
                        >
                          <CheckCircle fontSize="small" />
                        </IconButton>
                      )}
                      {(booking.status === 'pending' || booking.status === 'confirmed') && (
                        <IconButton
                          size="small"
                          sx={{ color: '#F87171', '&:hover': { bgcolor: 'rgba(248,113,113,0.1)' } }}
                          onClick={() => cancelBooking(booking.id)}
                        >
                          <Cancel fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
};

export default BookingsPage;
