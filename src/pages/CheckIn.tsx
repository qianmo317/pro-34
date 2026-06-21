import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Divider,
  Alert,
  Stack,
  Chip,
  Card,
  CardContent,
} from '@mui/material';
import {
  Hotel as HotelIcon,
  Person as PersonIcon,
  CreditCard as CreditCardIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useRoomsStore } from '@/store/roomsStore';
import { useStayStore } from '@/store/stayStore';
import { useBookingsStore } from '@/store/bookingsStore';
import { ROOM_TYPE_LABELS, ROOM_TYPE_PRICES } from '@/utils/constants';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { Room, Booking, GuestInfo } from '@/types';

const CheckInPage: React.FC = () => {
  const navigate = useNavigate();
  const { roomId } = useParams<{ roomId: string }>();
  const { getRoomById } = useRoomsStore();
  const { checkIn } = useStayStore();
  const { bookings, confirmBooking } = useBookingsStore();

  const [room, setRoom] = useState<Room | null>(null);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [formData, setFormData] = useState({
    guestName: '',
    idCard: '',
    phone: '',
    email: '',
    nationality: '中国',
    expectedCheckOutDate: '',
    deposit: '',
    paymentMethod: '现金',
  });

  useEffect(() => {
    if (roomId) {
      const r = getRoomById(roomId);
      if (r) {
        setRoom(r);
        const pendingBookings = bookings.filter(
          (b) => (b.roomId === roomId || b.roomType === r.type) && b.status === 'confirmed'
        );
        if (pendingBookings.length > 0) {
          const booking = pendingBookings[0];
          setSelectedBooking(booking);
          setFormData({
            guestName: booking.guestInfo.name,
            idCard: booking.guestInfo.idCard,
            phone: booking.guestInfo.phone,
            email: booking.guestInfo.email || '',
            nationality: booking.guestInfo.nationality || '中国',
            expectedCheckOutDate: booking.checkOutDate,
            deposit: String(booking.deposit || booking.totalPrice * 0.3),
            paymentMethod: '现金',
          });
        } else {
          const tomorrow = new Date();
          tomorrow.setDate(tomorrow.getDate() + 1);
          setFormData((prev) => ({
            ...prev,
            expectedCheckOutDate: formatDate(tomorrow.toISOString()),
            deposit: String(ROOM_TYPE_PRICES[r.type] * 0.5),
          }));
        }
      }
    }
  }, [roomId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!room) {
      setError('房间信息错误');
      return;
    }

    if (!formData.guestName.trim()) {
      setError('请输入客人姓名');
      return;
    }
    if (!formData.idCard.trim()) {
      setError('请输入身份证号');
      return;
    }
    if (!formData.phone.trim()) {
      setError('请输入联系电话');
      return;
    }
    if (!formData.expectedCheckOutDate) {
      setError('请选择预计退房日期');
      return;
    }

    try {
      const guestInfo: Omit<GuestInfo, 'id'> = {
        name: formData.guestName,
        idCard: formData.idCard,
        phone: formData.phone,
        email: formData.email || undefined,
        nationality: formData.nationality || undefined,
      };

      const result = checkIn({
        roomId: room.id,
        guestInfo,
        bookingId: selectedBooking?.id,
        expectedCheckOutDate: formData.expectedCheckOutDate,
        deposit: Number(formData.deposit) || 0,
      });

      if (selectedBooking) {
        confirmBooking(selectedBooking.id);
      }

      setSuccess(`入住登记成功！房间 ${room.roomNumber} 已分配给 ${guestInfo.name}`);

      setTimeout(() => {
        navigate('/rooms');
      }, 2000);
    } catch (err: any) {
      setError(err.message || '入住登记失败');
    }
  };

  if (!room) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">房间不存在</Alert>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/rooms')} sx={{ mt: 2 }}>
          返回客房看板
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4 }}>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/rooms')} variant="outlined">
          返回
        </Button>
        <Typography variant="h4" sx={{ fontFamily: 'Cinzel', color: 'gold.400' }}>
          入住登记
        </Typography>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" icon={<CheckCircleIcon />} sx={{ mb: 3 }}>
          {success}
        </Alert>
      )}

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ background: 'linear-gradient(135deg, dark.800 0%, dark.900 100%)', border: 1, borderColor: 'gold.500' }}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
                <HotelIcon sx={{ color: 'gold.400', fontSize: 40 }} />
                <Box>
                  <Typography variant="h5" sx={{ fontFamily: 'Cinzel', color: 'gold.300' }}>
                    {room.roomNumber}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {room.typeName}
                  </Typography>
                </Box>
              </Stack>
              <Divider sx={{ borderColor: 'gold.800', mb: 3 }} />
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">房型</Typography>
                  <Typography>{ROOM_TYPE_LABELS[room.type]}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">楼层</Typography>
                  <Typography>{room.floor} 层</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">面积</Typography>
                  <Typography>{room.area} m²</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">可住</Typography>
                  <Typography>{room.capacity} 人</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">房价</Typography>
                  <Typography sx={{ color: 'gold.400', fontWeight: 600 }}>
                    {formatCurrency(room.pricePerNight)}/晚
                  </Typography>
                </Box>
                <Chip
                  label="空闲可入住"
                  color="vacant"
                  sx={{ alignSelf: 'flex-start' }}
                />
              </Stack>
            </CardContent>
          </Card>

          {selectedBooking && (
            <Card sx={{ mt: 3, border: 1, borderColor: 'gold.800', background: 'dark.800' }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ color: 'gold.400', mb: 2 }}>
                  关联预订信息
                </Typography>
                <Stack spacing={1}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="text.secondary" variant="body2">预订号</Typography>
                    <Typography variant="body2">{selectedBooking.bookingNo}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="text.secondary" variant="body2">入住</Typography>
                    <Typography variant="body2">{selectedBooking.checkInDate}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="text.secondary" variant="body2">退房</Typography>
                    <Typography variant="body2">{selectedBooking.checkOutDate}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography color="text.secondary" variant="body2">共</Typography>
                    <Typography variant="body2">{selectedBooking.nights} 晚</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          )}
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, background: 'dark.800', border: 1, borderColor: 'dark.700' }}>
            <form onSubmit={handleSubmit}>
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 4 }}>
                <PersonIcon sx={{ color: 'gold.500' }} />
                <Typography variant="h6" sx={{ color: 'gold.300' }}>客人信息</Typography>
              </Stack>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="客人姓名 *"
                    name="guestName"
                    value={formData.guestName}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="身份证号 *"
                    name="idCard"
                    value={formData.idCard}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="联系电话 *"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="电子邮箱"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="国籍"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ borderColor: 'dark.700', mb: 4 }} />

              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 4 }}>
                <CreditCardIcon sx={{ color: 'gold.500' }} />
                <Typography variant="h6" sx={{ color: 'gold.300' }}>入住信息</Typography>
              </Stack>

              <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="预计退房日期 *"
                    name="expectedCheckOutDate"
                    type="date"
                    value={formData.expectedCheckOutDate}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="押金金额 (元)"
                    name="deposit"
                    type="number"
                    value={formData.deposit}
                    onChange={handleChange}
                    InputProps={{ inputProps: { min: 0 } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="支付方式"
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    SelectProps={{ native: true }}
                  >
                    <option value="现金">现金</option>
                    <option value="银行卡">银行卡</option>
                    <option value="信用卡">信用卡</option>
                    <option value="微信">微信支付</option>
                    <option value="支付宝">支付宝</option>
                  </TextField>
                </Grid>
              </Grid>

              <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
                <Button variant="outlined" onClick={() => navigate('/rooms')}>
                  取消
                </Button>
                <Button type="submit" variant="gold" size="large">
                  确认入住
                </Button>
              </Stack>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CheckInPage;
