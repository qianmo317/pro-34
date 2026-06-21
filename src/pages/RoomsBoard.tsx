import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  Hotel,
  Person,
  KingBed,
  SquareFoot,
  MeetingRoom,
  Logout as LogoutIcon,
  Close,
  Phone,
  Badge,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useRoomsStore } from '@/store/roomsStore';
import { useStayStore } from '@/store/stayStore';
import { Room } from '@/types';
import { colors } from '@/theme/colors';
import {
  ROOM_STATUS_LABELS,
  FLOORS,
} from '@/utils/constants';
import { formatCurrency, formatDateTime, maskPhone, maskIdCard } from '@/utils/formatters';

export const RoomsBoardPage: React.FC = () => {
  const navigate = useNavigate();
  const { selectedFloor, setSelectedFloor, getRoomsByFloor } = useRoomsStore();
  const { getActiveStayByRoom } = useStayStore();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const rooms = getRoomsByFloor(selectedFloor);
  const stay = selectedRoom ? getActiveStayByRoom(selectedRoom.id) : undefined;

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
  };

  const handleCloseDialog = () => {
    setSelectedRoom(null);
  };

  const handleCheckIn = () => {
    if (selectedRoom) {
      navigate(`/checkin/${selectedRoom.id}`);
      handleCloseDialog();
    }
  };

  const handleCheckOut = () => {
    if (selectedRoom) {
      navigate(`/checkout/${selectedRoom.id}`);
      handleCloseDialog();
    }
  };

  const statusChipColor = (status: string) => {
    switch (status) {
      case 'vacant':
        return 'vacant';
      case 'occupied':
        return 'occupied';
      case 'reserved':
        return 'reserved';
      case 'maintenance':
        return 'maintenance';
      case 'cleaning':
        return 'cleaning';
      default:
        return 'default';
    }
  };

  return (
    <Box>
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 2 }}>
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
                楼层选择
              </Typography>
              <Typography variant="body2" sx={{ color: colors.dark[200] }}>
                点击楼层标签切换查看不同楼层的客房状态
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              {Object.entries(ROOM_STATUS_LABELS).map(([key, label]) => (
                <Chip
                  key={key}
                  color={statusChipColor(key) as any}
                  label={label}
                  variant="outlined"
                  size="small"
                />
              ))}
            </Box>
          </Box>
          <Divider sx={{ borderColor: colors.gold[700], mb: 2 }} />
          <Tabs
            value={selectedFloor}
            onChange={(_, value) => setSelectedFloor(value)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                fontFamily: '"Cinzel", serif',
                fontSize: '1rem',
                px: 4,
                py: 2,
                minWidth: 120,
              },
            }}
          >
            {FLOORS.map((floor) => (
              <Tab key={floor} value={floor} label={`${floor}F 楼层`} />
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <Grid container spacing={2.5}>
        {rooms.map((room) => (
          <Grid item xs={12} sm={6} md={4} lg={3} xl={2} key={room.id}>
            <Card
              onClick={() => handleRoomClick(room)}
              sx={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: (() => {
                    switch (room.status) {
                      case 'vacant': return 'linear-gradient(90deg, #0F5132, #4ADE80)';
                      case 'occupied': return 'linear-gradient(90deg, #7A1F1F, #F87171)';
                      case 'reserved': return `linear-gradient(90deg, ${colors.gold[600]}, ${colors.gold[400]})`;
                      case 'maintenance': return 'linear-gradient(90deg, #555555, #888888)';
                      case 'cleaning': return 'linear-gradient(90deg, #1E4D6B, #7DD3FC)';
                      default: return colors.gold[500];
                    }
                  })(),
                },
                '&:hover': {
                  transform: 'translateY(-4px)',
                  '& .room-number': {
                    transform: 'scale(1.05)',
                  },
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Typography
                    className="room-number"
                    variant="h3"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      background: `linear-gradient(135deg, ${colors.gold[200]}, ${colors.gold[500]})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      transition: 'all 0.3s ease',
                      lineHeight: 1,
                    }}
                  >
                    {room.roomNumber}
                  </Typography>
                  <Chip
                    color={statusChipColor(room.status) as any}
                    label={ROOM_STATUS_LABELS[room.status]}
                    variant="outlined"
                    size="small"
                  />
                </Box>

                <Typography variant="body1" sx={{ color: colors.champagne, mb: 1.5, fontWeight: 500 }}>
                  {room.typeName}
                </Typography>

                <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <KingBed sx={{ fontSize: 16, color: colors.gold[400] }} />
                    <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                      {room.capacity}人
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <SquareFoot sx={{ fontSize: 16, color: colors.gold[400] }} />
                    <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                      {room.area}㎡
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ borderColor: 'rgba(212,175,55,0.15)', mb: 2 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      color: colors.gold[300],
                    }}
                  >
                    {formatCurrency(room.pricePerNight)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                    / 晚
                  </Typography>
                </Box>

                {room.currentGuest && (
                  <>
                    <Divider sx={{ borderColor: 'rgba(212,175,55,0.15)', my: 2 }} />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar
                        sx={{
                          width: 28,
                          height: 28,
                          fontSize: '0.75rem',
                          background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                          color: colors.dark[900],
                        }}
                      >
                        {room.currentGuest.name.charAt(0)}
                      </Avatar>
                      <Typography variant="caption" sx={{ color: colors.ivory }}>
                        {room.currentGuest.name}
                      </Typography>
                    </Box>
                  </>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={!!selectedRoom}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        {selectedRoom && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Hotel sx={{ color: colors.gold[400], fontSize: 32 }} />
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      color: colors.gold[300],
                      lineHeight: 1.1,
                    }}
                  >
                    {selectedRoom.roomNumber} 房
                  </Typography>
                  <Typography variant="subtitle1" sx={{ color: colors.champagne }}>
                    {selectedRoom.typeName}
                  </Typography>
                </Box>
              </Box>
              <IconButton onClick={handleCloseDialog} sx={{ color: colors.gold[300] }}>
                <Close />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: colors.gold[700] }}>
              <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      color: colors.gold[300],
                      mb: 2,
                    }}
                  >
                    房间信息
                  </Typography>
                  <List sx={{ p: 0 }}>
                    <ListItem sx={{ px: 0, py: 1 }}>
                      <Person sx={{ color: colors.gold[400], mr: 2 }} />
                      <ListItemText primary="可容纳人数" secondary={`${selectedRoom.capacity} 人`} sx={{ '& .MuiListItemText-primary': { color: colors.dark[200] }, '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '1rem' } }} />
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 1 }}>
                      <SquareFoot sx={{ color: colors.gold[400], mr: 2 }} />
                      <ListItemText primary="房间面积" secondary={`${selectedRoom.area} ㎡`} sx={{ '& .MuiListItemText-primary': { color: colors.dark[200] }, '& .MuiListItemText-secondary': { color: colors.ivory, fontSize: '1rem' } }} />
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 1 }}>
                      <KingBed sx={{ color: colors.gold[400], mr: 2 }} />
                      <ListItemText primary="房价" secondary={formatCurrency(selectedRoom.pricePerNight) + ' / 晚'} sx={{ '& .MuiListItemText-primary': { color: colors.dark[200] }, '& .MuiListItemText-secondary': { color: colors.gold[300], fontSize: '1.1rem', fontFamily: '"Cinzel", serif' } }} />
                    </ListItem>
                    <ListItem sx={{ px: 0, py: 1 }}>
                      <Badge sx={{ color: colors.gold[400], mr: 2 }} />
                      <ListItemText primary="当前状态" secondary={
                        <Chip color={statusChipColor(selectedRoom.status) as any} label={ROOM_STATUS_LABELS[selectedRoom.status]} variant="outlined" size="small" />
                      } sx={{ '& .MuiListItemText-primary': { color: colors.dark[200] } }} />
                    </ListItem>
                  </List>
                  {selectedRoom.description && (
                    <>
                      <Divider sx={{ my: 2, borderColor: colors.gold[700] }} />
                      <Typography variant="body2" sx={{ color: colors.champagne, fontStyle: 'italic' }}>
                        {selectedRoom.description}
                      </Typography>
                    </>
                  )}
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Cinzel", serif',
                      color: colors.gold[300],
                      mb: 2,
                    }}
                  >
                    {selectedRoom.status === 'occupied' ? '入住客人信息' : '客人信息'}
                  </Typography>
                  {stay || selectedRoom.currentGuest ? (
                    <List sx={{ p: 0 }}>
                      <ListItem sx={{ px: 0, py: 1 }}>
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            mr: 2,
                            background: `linear-gradient(135deg, ${colors.gold[500]}, ${colors.gold[700]})`,
                            color: colors.dark[900],
                            fontWeight: 600,
                          }}
                        >
                          {(stay?.guestInfo || selectedRoom.currentGuest)?.name.charAt(0)}
                        </Avatar>
                        <ListItemText
                          primary={(stay?.guestInfo || selectedRoom.currentGuest)?.name}
                          secondary="客人姓名"
                          sx={{
                            '& .MuiListItemText-primary': { color: colors.ivory, fontSize: '1.1rem', fontWeight: 500 },
                            '& .MuiListItemText-secondary': { color: colors.dark[200] },
                          }}
                        />
                      </ListItem>
                      <ListItem sx={{ px: 0, py: 1 }}>
                        <Phone sx={{ color: colors.gold[400], mr: 2 }} />
                        <ListItemText
                          primary={maskPhone((stay?.guestInfo || selectedRoom.currentGuest)?.phone || '')}
                          secondary="联系电话"
                          sx={{
                            '& .MuiListItemText-primary': { color: colors.ivory },
                            '& .MuiListItemText-secondary': { color: colors.dark[200] },
                          }}
                        />
                      </ListItem>
                      <ListItem sx={{ px: 0, py: 1 }}>
                        <Badge sx={{ color: colors.gold[400], mr: 2 }} />
                        <ListItemText
                          primary={maskIdCard((stay?.guestInfo || selectedRoom.currentGuest)?.idCard || '')}
                          secondary="证件号码"
                          sx={{
                            '& .MuiListItemText-primary': { color: colors.ivory },
                            '& .MuiListItemText-secondary': { color: colors.dark[200] },
                          }}
                        />
                      </ListItem>
                      {stay && (
                        <>
                          <Divider sx={{ my: 2, borderColor: colors.gold[700] }} />
                          <ListItem sx={{ px: 0, py: 1 }}>
                            <MeetingRoom sx={{ color: colors.gold[400], mr: 2 }} />
                            <ListItemText
                              primary={formatDateTime(stay.checkInTime)}
                              secondary="入住时间"
                              sx={{
                                '& .MuiListItemText-primary': { color: colors.ivory },
                                '& .MuiListItemText-secondary': { color: colors.dark[200] },
                              }}
                            />
                          </ListItem>
                          <ListItem sx={{ px: 0, py: 1 }}>
                            <LogoutIcon sx={{ color: colors.gold[400], mr: 2 }} />
                            <ListItemText
                              primary={formatDateTime(stay.expectedCheckOutTime)}
                              secondary="预计退房"
                              sx={{
                                '& .MuiListItemText-primary': { color: colors.ivory },
                                '& .MuiListItemText-secondary': { color: colors.dark[200] },
                              }}
                            />
                          </ListItem>
                        </>
                      )}
                    </List>
                  ) : (
                    <Typography variant="body2" sx={{ color: colors.dark[200], fontStyle: 'italic', py: 4, textAlign: 'center' }}>
                      该房间暂无入住客人
                    </Typography>
                  )}
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3, borderTop: `1px solid ${colors.gold[700]}` }}>
              <Button onClick={handleCloseDialog} variant="gold-outlined">
                关闭
              </Button>
              {selectedRoom.status === 'vacant' && (
                <Button variant="gold" startIcon={<MeetingRoom />} onClick={handleCheckIn}>
                  办理入住
                </Button>
              )}
              {selectedRoom.status === 'occupied' && (
                <Button variant="gold" startIcon={<LogoutIcon />} onClick={handleCheckOut}>
                  办理退房
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default RoomsBoardPage;
