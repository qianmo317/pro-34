import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material';
import { Visibility, VisibilityOff, Diamond, Lock, Person } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { colors } from '@/theme/colors';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await login(username, password);
      if (success) {
        navigate('/');
      } else {
        setError('用户名或密码错误，请重试');
      }
    } catch (err) {
      setError('登录失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `
          radial-gradient(ellipse at top, rgba(212,175,55,0.15) 0%, transparent 50%),
          radial-gradient(ellipse at bottom, rgba(212,175,55,0.08) 0%, transparent 50%),
          linear-gradient(180deg, ${colors.dark[900]} 0%, #000 100%)
        `,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: '10%',
          left: '10%',
          width: 300,
          height: 300,
          background: `radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%)`,
          borderRadius: '50%',
          filter: 'blur(40px)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '10%',
          width: 400,
          height: 400,
          background: `radial-gradient(circle, rgba(184,134,11,0.1) 0%, transparent 70%)`,
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3,
          zIndex: 1,
          maxWidth: 480,
          width: '100%',
          px: 4,
        }}
      >
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${colors.gold[400]} 0%, ${colors.gold[600]} 100%)`,
              boxShadow: `0 0 60px rgba(212,175,55,0.4)`,
              mb: 2,
            }}
          >
            <Diamond sx={{ fontSize: 48, color: colors.dark[900] }} />
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Cinzel", serif',
              color: colors.gold[300],
              fontWeight: 700,
              letterSpacing: 3,
              mb: 1,
            }}
          >
            ROYAL PALACE
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              color: colors.champagne,
              fontStyle: 'italic',
              fontSize: '1.3rem',
              letterSpacing: 4,
            }}
          >
            皇家金殿酒店管理系统
          </Typography>
        </Box>

        <Divider
          sx={{
            width: '60%',
            borderColor: colors.gold[600],
            '&::before, &::after': {
              borderColor: colors.gold[600],
            },
          }}
        />

        <Card
          sx={{
            width: '100%',
            background: `linear-gradient(145deg, rgba(31,31,31,0.95) 0%, rgba(26,26,26,0.98) 100%)`,
            border: `1px solid ${colors.gold[600]}`,
            borderRadius: 4,
            backdropFilter: 'blur(10px)',
            boxShadow: `
              0 25px 80px rgba(0,0,0,0.6),
              0 0 80px rgba(212,175,55,0.08),
              inset 0 1px 0 rgba(212,175,55,0.15)
            `,
          }}
        >
          <CardContent sx={{ p: 5 }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Cinzel", serif',
                color: colors.gold[300],
                textAlign: 'center',
                mb: 4,
                letterSpacing: 2,
              }}
            >
              尊贵登录
            </Typography>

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

            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                fullWidth
                label="用户名"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: colors.gold[400] }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                fullWidth
                label="密码"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: colors.gold[400] }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: colors.gold[400] }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                variant="gold"
                fullWidth
                size="large"
                disabled={loading}
                sx={{
                  mt: 2,
                  py: 1.8,
                  fontSize: '1rem',
                  fontFamily: '"Cinzel", serif',
                  letterSpacing: 2,
                }}
              >
                {loading ? <CircularProgress size={24} sx={{ color: colors.dark[900] }} /> : '登 录'}
              </Button>
            </Box>

            <Box
              sx={{
                mt: 4,
                pt: 3,
                borderTop: `1px solid ${colors.gold[700]}`,
                textAlign: 'center',
              }}
            >
              <Typography variant="caption" sx={{ color: colors.dark[200] }}>
                演示账号：
              </Typography>
              <Box sx={{ mt: 1, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="caption" sx={{ color: colors.gold[300] }}>
                  管理员：admin / admin123
                </Typography>
                <Typography variant="caption" sx={{ color: colors.gold[300] }}>
                  前台：reception / recept123
                </Typography>
                <Typography variant="caption" sx={{ color: colors.gold[300] }}>
                  经理：manager / manager123
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Typography
          variant="caption"
          sx={{
            color: colors.dark[300],
            fontFamily: '"Cormorant Garamond", serif',
            fontStyle: 'italic',
            mt: 2,
          }}
        >
          © 2026 Royal Palace Hotel. All Rights Reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;
