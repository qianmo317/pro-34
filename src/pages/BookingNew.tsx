import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Grid,
  MenuItem,
  Divider,
  Alert,
  IconButton,
} from '@mui/material';
import { ArrowBack, Save, Edit } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useBookingsStore } from '@/store/bookingsStore';
import { RoomType } from '@/types';
import { colors } from '@/theme/colors';
import { ROOM_TYPE_LABELS, ROOM_TYPE_PRICES } from '@/utils/constants';
import { calculateNights, formatCurrency } from '@/utils/formatters';
import { format } from 'date-fns';

export const BookingNewPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { createBooking, updateBooking, getBookingById } = useBookingsStore();
  const isEditMode = !!id;
  const existingBooking = isEditMode ? getBookingById(id) : undefined;

  const today = format(new Date(), 'yyyy-MM-dd');
  const tomorrow = format(new Date(Date.now() + 86400000), 'yyyy-MM-dd');

  const [formData, setFormData] = useState({
    guestName: existingBooking?.guestInfo.name || '',
    idCard: existingBooking?.guestInfo.idCard || '',
    phone: existingBooking?.guestInfo.phone || '',
    email: existingBooking?.guestInfo.email || '',
    roomType: (existingBooking?.roomType || 'deluxe') as RoomType,
    checkInDate: existingBooking?.checkInDate || today,
    checkOutDate: existingBooking?.checkOutDate || tomorrow,
    deposit: existingBooking?.deposit ? String(existingBooking.deposit) : '',
    specialRequests: existingBooking?.specialRequests || '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const nights = useMemo(() => {
    if (formData.checkInDate && formData.checkOutDate) {
      return calculateNights(formData.checkInDate, formData.checkOutDate);
    }
    return 0;
  }, [formData.checkInDate, formData.checkOutDate]);

  const totalPrice = nights * ROOM_TYPE_PRICES[formData.roomType];
  const suggestedDeposit = Math.floor(totalPrice * 0.3);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.guestName || !formData.idCard || !formData.phone) {
      setError('请填写必填项：客人姓名、证件号码、联系电话');
      return;
    }

    if (nights < 1) {
      setError('退房日期必须晚于入住日期');
      return;
    }

    try {
      const nightsCalc = calculateNights(formData.checkInDate, formData.checkOutDate);
      const totalPrice = ROOM_TYPE_PRICES[formData.roomType] * nightsCalc;
      const finalDeposit = formData.deposit ? Number(formData.deposit) : suggestedDeposit;

      if (isEditMode && id) {
        updateBooking(id, {
          guestInfo: {
            ...(existingBooking?.guestInfo || { id: '', name: '', idCard: '', phone: '', nationality: '' }),
            name: formData.guestName,
            idCard: formData.idCard,
            phone: formData.phone,
            email: formData.email,
          },
          roomType: formData.roomType,
          roomTypeName: ROOM_TYPE_LABELS[formData.roomType],
          checkInDate: formData.checkInDate,
          checkOutDate: formData.checkOutDate,
          nights: nightsCalc,
          totalPrice,
          deposit: finalDeposit,
          specialRequests: formData.specialRequests,
        });
        setSuccess('预订修改成功！');
        setTimeout(() => {
          navigate(`/bookings/${id}`);
        }, 1500);
      } else {
        const booking = createBooking({
          guestInfo: {
            name: formData.guestName,
            idCard: formData.idCard,
            phone: formData.phone,
            email: formData.email,
          },
          roomType: formData.roomType,
          checkInDate: formData.checkInDate,
          checkOutDate: formData.checkOutDate,
          deposit: finalDeposit,
          specialRequests: formData.specialRequests,
        });

        setSuccess(`预订创建成功！预订号：${booking.bookingNo}`);
        setTimeout(() => {
          navigate('/bookings');
        }, 1500);
      }
    } catch (err) {
      setError(isEditMode ? '修改预订失败，请稍后重试' : '创建预订失败，请稍后重试');
    }
  };

  if (isEditMode && !existingBooking) {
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
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <IconButton
          onClick={() => navigate(isEditMode ? `/bookings/${id}` : '/bookings')}
          sx={{ color: colors.gold[400], '&:hover': { bgcolor: 'rgba(212,175,55,0.1)' } }}
        >
          <ArrowBack />
        </IconButton>
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontFamily: '"Cinzel", serif',
              color: colors.gold[300],
              letterSpacing: 1,
            }}
          >
            {isEditMode ? '修改预订' : '新建预订'}
          </Typography>
          <Typography variant="body2" sx={{ color: colors.dark[200] }}>
            {isEditMode
              ? `编辑预订 ${existingBooking?.bookingNo || ''} 的信息`
              : '录入客人信息创建新的客房预订'}
          </Typography>
        </Box>
      </Box>

      <Card>
        <CardContent sx={{ p: 5 }}>
          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                bgcolor: 'rgba(248,113,113,0.1)',
                border: '1px solid rgba(248,113,113,0.3)',
                color: '#F87171',
                '& .MuiAlert-icon': { color: '#F87171' },
              }}
            >
              {error}
            </Alert>
          )}
          {success && (
            <Alert
              severity="success"
              sx={{
                mb: 3,
                bgcolor: 'rgba(74,222,128,0.1)',
                border: '1px solid rgba(74,222,128,0.3)',
                color: '#4ADE80',
                '& .MuiAlert-icon': { color: '#4ADE80' },
              }}
            >
              {success}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Cinzel", serif',
                color: colors.gold[300],
                mb: 2,
              }}
            >
              客人信息
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  required
                  label="客人姓名"
                  value={formData.guestName}
                  onChange={(e) => handleChange('guestName', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  required
                  label="证件号码"
                  value={formData.idCard}
                  onChange={(e) => handleChange('idCard', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  required
                  label="联系电话"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="电子邮箱"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
              </Grid>
            </Grid>

            <Divider sx={{ borderColor: colors.gold[700], mb: 4 }} />

            <Typography
              variant="h6"
              sx={{
                fontFamily: '"Cinzel", serif',
                color: colors.gold[300],
                mb: 2,
              }}
            >
              预订信息
            </Typography>
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  select
                  label="房型选择"
                  value={formData.roomType}
                  onChange={(e) => handleChange('roomType', e.target.value)}
                >
                  {Object.entries(ROOM_TYPE_LABELS).map(([value, label]) => (
                    <MenuItem key={value} value={value}>
                      {label} - {formatCurrency(ROOM_TYPE_PRICES[value as RoomType])}/晚
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="入住日期"
                  value={formData.checkInDate}
                  onChange={(e) => handleChange('checkInDate', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  type="date"
                  label="退房日期"
                  value={formData.checkOutDate}
                  onChange={(e) => handleChange('checkOutDate', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  type="number"
                  label="押金金额"
                  value={formData.deposit}
                  placeholder={`建议押金：${formatCurrency(suggestedDeposit)}`}
                  onChange={(e) => handleChange('deposit', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="特殊要求"
                  value={formData.specialRequests}
                  onChange={(e) => handleChange('specialRequests', e.target.value)}
                  placeholder="如：高楼层、无烟房、加床等..."
                />
              </Grid>
            </Grid>

            <Divider sx={{ borderColor: colors.gold[700], mb: 4 }} />

            <Card
              sx={{
                mb: 4,
                background: 'rgba(212,175,55,0.05)',
                border: `1px solid ${colors.gold[600]}`,
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={6} md={3}>
                    <Typography variant="caption" sx={{ color: colors.dark[200], display: 'block', mb: 0.5 }}>
                      房型
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.ivory, fontWeight: 500 }}>
                      {ROOM_TYPE_LABELS[formData.roomType]}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Typography variant="caption" sx={{ color: colors.dark[200], display: 'block', mb: 0.5 }}>
                      间夜数
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.ivory, fontWeight: 500 }}>
                      {nights} 晚
                    </Typography>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Typography variant="caption" sx={{ color: colors.dark[200], display: 'block', mb: 0.5 }}>
                      单价
                    </Typography>
                    <Typography variant="body1" sx={{ color: colors.gold[300], fontWeight: 500 }}>
                      {formatCurrency(ROOM_TYPE_PRICES[formData.roomType])}
                    </Typography>
                  </Grid>
                  <Grid item xs={6} md={3}>
                    <Typography variant="caption" sx={{ color: colors.dark[200], display: 'block', mb: 0.5 }}>
                      总金额
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: '"Cinzel", serif',
                        background: `linear-gradient(135deg, ${colors.gold[200]}, ${colors.gold[500]})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {formatCurrency(totalPrice)}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button variant="gold-outlined" onClick={() => navigate(isEditMode ? `/bookings/${id}` : '/bookings')}>
                取消
              </Button>
              <Button variant="gold" type="submit" startIcon={isEditMode ? <Edit /> : <Save />}>
                {isEditMode ? '保存修改' : '创建预订'}
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default BookingNewPage;
