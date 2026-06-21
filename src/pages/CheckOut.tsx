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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Hotel as HotelIcon,
  Person as PersonIcon,
  CreditCard as CreditCardIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  Receipt as ReceiptIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useRoomsStore } from '@/store/roomsStore';
import { useStayStore } from '@/store/stayStore';
import { ROOM_TYPE_LABELS } from '@/utils/constants';
import { formatCurrency, formatDateTime } from '@/utils/formatters';
import { Room, StayRecord, ChargeItem } from '@/types';
import { differenceInDays } from 'date-fns';

const CheckOutPage: React.FC = () => {
  const navigate = useNavigate();
  const { roomId } = useParams<{ roomId: string }>();
  const { getRoomById } = useRoomsStore();
  const { getActiveStayByRoom, checkOut, addCharge } = useStayStore();

  const [room, setRoom] = useState<Room | null>(null);
  const [stay, setStay] = useState<StayRecord | null>(null);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('现金');
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [checkOutResult, setCheckOutResult] = useState<{
    totalAmount: number;
    stayNights: number;
    roomCharge: number;
  } | null>(null);

  const [addChargeOpen, setAddChargeOpen] = useState(false);
  const [chargeForm, setChargeForm] = useState({
    name: '',
    amount: '',
    quantity: '1',
    remark: '',
  });

  useEffect(() => {
    if (roomId) {
      const r = getRoomById(roomId);
      if (r) setRoom(r);
      const s = getActiveStayByRoom(roomId);
      if (s) setStay(s);
    }
  }, [roomId]);

  const calculateRoomCharge = () => {
    if (!stay || !room) return 0;
    const checkIn = new Date(stay.checkInTime);
    const now = new Date();
    const nights = Math.max(1, differenceInDays(now, checkIn));
    return nights * room.pricePerNight;
  };

  const calculateStayNights = () => {
    if (!stay) return 1;
    const checkIn = new Date(stay.checkInTime);
    const now = new Date();
    return Math.max(1, differenceInDays(now, checkIn));
  };

  const getExtraChargesTotal = () => {
    if (!stay) return 0;
    return stay.extraCharges.reduce((sum, c) => sum + c.amount * c.quantity, 0);
  };

  const getTotalAmount = () => {
    return calculateRoomCharge() + getExtraChargesTotal() - (stay?.deposit || 0);
  };

  const handleAddCharge = () => {
    if (!stay) return;
    if (!chargeForm.name.trim() || !chargeForm.amount) {
      setError('请输入消费项目名称和金额');
      return;
    }
    try {
      addCharge(stay.id, {
        name: chargeForm.name,
        amount: Number(chargeForm.amount),
        quantity: Number(chargeForm.quantity) || 1,
        remark: chargeForm.remark || undefined,
      });
      setAddChargeOpen(false);
      setChargeForm({ name: '', amount: '', quantity: '1', remark: '' });
      setStay(getActiveStayByRoom(roomId!) || null);
    } catch (err: any) {
      setError(err.message || '添加消费失败');
    }
  };

  const handleCheckOut = () => {
    if (!stay) return;
    try {
      const result = checkOut(stay.id, paymentMethod);
      setCheckOutResult({
        totalAmount: result.totalAmount || getTotalAmount(),
        stayNights: calculateStayNights(),
        roomCharge: calculateRoomCharge(),
      });
      setShowSuccessDialog(true);
    } catch (err: any) {
      setError(err.message || '退房失败');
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

  if (!stay) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="warning">该房间当前没有在住客人</Alert>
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
          退房结算
        </Typography>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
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
                  <Typography color="text.secondary">房价</Typography>
                  <Typography sx={{ color: 'gold.400' }}>{formatCurrency(room.pricePerNight)}/晚</Typography>
                </Box>
              </Stack>
              <Divider sx={{ borderColor: 'dark.700', my: 3 }} />
              <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 2 }}>
                <PersonIcon sx={{ color: 'gold.500', fontSize: 20 }} />
                <Typography variant="subtitle2" sx={{ color: 'gold.300' }}>入住客人</Typography>
              </Stack>
              <Stack spacing={1}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary" variant="body2">姓名</Typography>
                  <Typography variant="body2">{stay.guestInfo.name}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary" variant="body2">电话</Typography>
                  <Typography variant="body2">{stay.guestInfo.phone}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary" variant="body2">入住时间</Typography>
                  <Typography variant="body2">{formatDateTime(stay.checkInTime)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary" variant="body2">已住</Typography>
                  <Typography variant="body2" sx={{ color: 'gold.400' }}>{calculateStayNights()} 晚</Typography>
                </Box>
              </Stack>
              <Chip label="在住中" color="occupied" sx={{ mt: 3 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 4, background: 'dark.800', border: 1, borderColor: 'dark.700', mb: 3 }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <ReceiptIcon sx={{ color: 'gold.500' }} />
              <Typography variant="h6" sx={{ color: 'gold.300' }}>消费明细</Typography>
              <Button
                size="small"
                startIcon={<AddIcon />}
                variant="outlined"
                onClick={() => setAddChargeOpen(true)}
                sx={{ ml: 'auto' }}
              >
                添加消费
              </Button>
            </Stack>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: 'gold.400', borderColor: 'dark.700' }}>项目</TableCell>
                    <TableCell sx={{ color: 'gold.400', borderColor: 'dark.700' }} align="right">单价</TableCell>
                    <TableCell sx={{ color: 'gold.400', borderColor: 'dark.700' }} align="right">数量</TableCell>
                    <TableCell sx={{ color: 'gold.400', borderColor: 'dark.700' }} align="right">小计</TableCell>
                    <TableCell sx={{ color: 'gold.400', borderColor: 'dark.700' }}>时间</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell sx={{ borderColor: 'dark.700' }}>房费 ({calculateStayNights()} 晚 × {formatCurrency(room.pricePerNight)})</TableCell>
                    <TableCell sx={{ borderColor: 'dark.700' }} align="right">{formatCurrency(room.pricePerNight)}</TableCell>
                    <TableCell sx={{ borderColor: 'dark.700' }} align="right">{calculateStayNights()}</TableCell>
                    <TableCell sx={{ borderColor: 'dark.700', color: 'gold.300' }} align="right">
                      {formatCurrency(calculateRoomCharge())}
                    </TableCell>
                    <TableCell sx={{ borderColor: 'dark.700' }}>—</TableCell>
                  </TableRow>
                  {stay.extraCharges.map((charge) => (
                    <TableRow key={charge.id}>
                      <TableCell sx={{ borderColor: 'dark.700' }}>{charge.name}</TableCell>
                      <TableCell sx={{ borderColor: 'dark.700' }} align="right">{formatCurrency(charge.amount)}</TableCell>
                      <TableCell sx={{ borderColor: 'dark.700' }} align="right">{charge.quantity}</TableCell>
                      <TableCell sx={{ borderColor: 'dark.700' }} align="right">
                        {formatCurrency(charge.amount * charge.quantity)}
                      </TableCell>
                      <TableCell sx={{ borderColor: 'dark.700' }}>{formatDateTime(charge.time)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Divider sx={{ borderColor: 'gold.800', my: 3 }} />

            <Stack spacing={1} sx={{ alignItems: 'flex-end' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: 280 }}>
                <Typography color="text.secondary">房费合计</Typography>
                <Typography>{formatCurrency(calculateRoomCharge())}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: 280 }}>
                <Typography color="text.secondary">其他消费</Typography>
                <Typography>{formatCurrency(getExtraChargesTotal())}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: 280 }}>
                <Typography color="text.secondary">押金</Typography>
                <Typography>- {formatCurrency(stay.deposit)}</Typography>
              </Box>
              <Divider sx={{ width: 280, borderColor: 'dark.700' }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', width: 280 }}>
                <Typography variant="h6" sx={{ color: 'gold.300' }}>应付总额</Typography>
                <Typography variant="h5" sx={{ color: 'gold.400', fontFamily: 'Cinzel', fontWeight: 700 }}>
                  {formatCurrency(getTotalAmount())}
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Paper sx={{ p: 4, background: 'dark.800', border: 1, borderColor: 'dark.700' }}>
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
              <CreditCardIcon sx={{ color: 'gold.500' }} />
              <Typography variant="h6" sx={{ color: 'gold.300' }}>支付信息</Typography>
            </Stack>

            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="支付方式"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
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
              <Button variant="gold" size="large" onClick={handleCheckOut}>
                确认退房
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Dialog open={addChargeOpen} onClose={() => setAddChargeOpen(false)}>
        <DialogTitle sx={{ fontFamily: 'Cinzel', color: 'gold.400', bgcolor: 'dark.800' }}>
          添加消费项目
        </DialogTitle>
        <DialogContent sx={{ bgcolor: 'dark.800', pt: 2 }}>
          <Stack spacing={3} sx={{ mt: 1, minWidth: 400 }}>
            <TextField
              fullWidth
              label="消费项目"
              value={chargeForm.name}
              onChange={(e) => setChargeForm({ ...chargeForm, name: e.target.value })}
              placeholder="如：餐厅消费、迷你吧、洗衣服务等"
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="金额 (元)"
                  type="number"
                  value={chargeForm.amount}
                  onChange={(e) => setChargeForm({ ...chargeForm, amount: e.target.value })}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="数量"
                  type="number"
                  value={chargeForm.quantity}
                  onChange={(e) => setChargeForm({ ...chargeForm, quantity: e.target.value })}
                  InputProps={{ inputProps: { min: 1 } }}
                />
              </Grid>
            </Grid>
            <TextField
              fullWidth
              label="备注"
              value={chargeForm.remark}
              onChange={(e) => setChargeForm({ ...chargeForm, remark: e.target.value })}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ bgcolor: 'dark.800', px: 3, pb: 3 }}>
          <Button onClick={() => setAddChargeOpen(false)}>取消</Button>
          <Button variant="gold" onClick={handleAddCharge}>确认添加</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showSuccessDialog} onClose={() => {}}>
        <DialogContent sx={{ bgcolor: 'dark.800', textAlign: 'center', py: 6, px: 8 }}>
          <CheckCircleIcon sx={{ color: 'success.main', fontSize: 72, mb: 2 }} />
          <Typography variant="h5" sx={{ fontFamily: 'Cinzel', color: 'gold.300', mb: 3 }}>
            退房成功
          </Typography>
          {checkOutResult && (
            <Stack spacing={1} sx={{ mb: 4 }}>
              <Typography variant="body1">
                房间 {room.roomNumber} 已完成退房
              </Typography>
              <Typography variant="body1">
                入住 {checkOutResult.stayNights} 晚，房费 {formatCurrency(checkOutResult.roomCharge)}
              </Typography>
              <Typography variant="h6" sx={{ color: 'gold.400', mt: 1 }}>
                实收金额：{formatCurrency(checkOutResult.totalAmount)}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                支付方式：{paymentMethod}
              </Typography>
            </Stack>
          )}
          <Button variant="gold" size="large" onClick={() => navigate('/rooms')}>
            返回客房看板
          </Button>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default CheckOutPage;
