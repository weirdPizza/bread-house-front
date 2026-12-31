import React, { useState } from 'react';
import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Divider,
  Stack,
  InputAdornment,
  IconButton,
  Alert,
  Link,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import { useNavigate } from 'react-router';

export default function Login({
  onLoginSuccess,
  onGoSignup,
  onFindId,
  onFindPassword,
  onKakaoLogin,
  onGoogleLogin,
}) {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!userId.trim() || !password.trim()) {
      setError('아이디와 비밀번호를 모두 입력해 주세요.');
      return;
    }

    try {
      setLoading(true);
      // const res = await fetch(`${serverUrl}/user/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   credentials: 'include',
      //   body: JSON.stringify({
      //     userId: userId.trim(),
      //     password,
      //     rememberMe,
      //   }),
      // });

      fetch(`${serverUrl}/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body : JSON.stringify({
          userId: userId.trim(),
          password,
          rememberMe
        })
      })
        .then(res => res.json())
        .then(data => {
          alert(data.message);
          if(data.success){
            navigate("/feed");
          }
        })

      // const data = await res.json().catch(() => ({}));

      // if (!res.ok) {
      //   setError(data.message || '아이디 또는 비밀번호가 올바르지 않습니다.');
      //   return;
      // }

      // if (onLoginSuccess) onLoginSuccess(data);
    } catch {
      setError('서버와 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: 4,
      }}
    >
      {/* 좌측 상단 로고 */}
      <Box
        component="img"
        src="/images/logo/logo.svg"
        alt="빵하우스 로고"
        sx={{
          position: 'absolute',
          top: 0,
          left: 4,
          width: 120,
          display: 'block',
        }}
      />

      <Card sx={{ width: '100%', maxWidth: 440, p: { xs: 3, sm: 4 } }}>
        {/* 헤더 */}
        <Stack alignItems="center" spacing={1} sx={{ mb: 3 }}>
          <Typography
            component="h1"
            sx={{
              fontSize: 22,
              fontWeight: 800,
              color: 'text.primary',
              display: 'flex',
              alignItems: 'center',
              letterSpacing: '-0.02em',
            }}
          >
            <Box
              component="img"
              src="/images/logo/txt_logo.svg"
              alt="빵하우스"
              sx={{ height: 22, width: 'auto', mr: 0.75 }}
            />
            로 로그인
          </Typography>
          <Typography
            sx={{
              fontSize: 16,
              color: 'text.secondary',
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            베이킹을 사랑하는 친구들의
            <br />
            갓 구운 일상들을 확인해보세요.
          </Typography>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2, fontSize: 14 }}>
            {error}
          </Alert>
        )}

        {/* 아이디 / 비밀번호 로그인 폼 */}
        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="아이디"
              fullWidth
              placeholder="아이디 입력"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              autoComplete="username"
              sx={{ bgcolor: 'background.default' }}
            />

            <TextField
              label="비밀번호"
              type={showPw ? 'text' : 'password'}
              fullWidth
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              sx={{ bgcolor: 'background.default' }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setShowPw((prev) => !prev)}
                      aria-label="비밀번호 표시 전환"
                      sx={{ color: 'text.secondary' }}
                    >
                      {showPw ? (
                        <VisibilityOffRoundedIcon fontSize="small" />
                      ) : (
                        <VisibilityRoundedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ mt: -0.5 }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                }
                label={
                  <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
                    로그인 유지
                  </Typography>
                }
              />

              <Stack direction="row" alignItems="center" spacing={1}>
                <Link
                  component="button"
                  type="button"
                  underline="hover"
                  onClick={onFindId}
                  sx={{ fontSize: 14, color: 'text.secondary' }}
                >
                  아이디 찾기
                </Link>
                <Typography sx={{ fontSize: 14, color: 'divider' }}>|</Typography>
                <Link
                  component="button"
                  type="button"
                  underline="hover"
                  onClick={onFindPassword}
                  sx={{ fontSize: 14, color: 'text.secondary' }}
                >
                  비밀번호 찾기
                </Link>
              </Stack>
            </Stack>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                py: 1.4,
                fontSize: 16,
                bgcolor: 'text.primary',
                color: 'background.paper',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3D3023', boxShadow: 'none' },
              }}
            >
              {loading ? '로그인 중...' : '로그인'}
            </Button>
          </Stack>
        </Box>

        <Divider sx={{ my: 2.5 }}>
          <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
            또는
          </Typography>
        </Divider>

        {/* 소셜 로그인 버튼 */}
        <Stack spacing={1.25}>
          <Button
            fullWidth
            variant="contained"
            onClick={onKakaoLogin}
            startIcon={
              <Box
                component="svg"
                viewBox="0 0 24 24"
                sx={{ width: 18, height: 18, fill: '#191919' }}
              >
                <path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.88 5.31 4.71 6.72l-1.01 3.74c-.09.33.28.59.56.4l4.47-2.96c.42.04.84.06 1.27.06 5.52 0 10-3.58 10-8s-4.48-8-10-8z" />
              </Box>
            }
            sx={{
              py: 1.25,
              fontSize: 16,
              bgcolor: '#FEE500',
              color: '#191919',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#F5DC00', boxShadow: 'none' },
            }}
          >
            카카오로 로그인
          </Button>

          <Button
            fullWidth
            variant="outlined"
            onClick={onGoogleLogin}
            startIcon={
              <Box
                component="svg"
                viewBox="0 0 24 24"
                sx={{ width: 18, height: 18 }}
              >
                <path
                  fill="#4285F4"
                  d="M23.74 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.58c-.28 1.52-1.14 2.81-2.43 3.67v3.05h3.93c2.3-2.12 3.66-5.24 3.66-8.93z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.3 0 6.07-1.09 8.09-2.95l-3.93-3.05c-1.09.73-2.49 1.16-4.16 1.16-3.2 0-5.91-2.16-6.88-5.06H1.06v3.14C3.07 21.23 7.21 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.12 14.1c-.25-.73-.39-1.52-.39-2.32s.14-1.59.39-2.32V6.32H1.06C.39 7.66 0 9.18 0 10.78c0 1.6.39 3.12 1.06 4.46l4.06-1.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.79 0 3.4.62 4.67 1.82l3.5-3.5C18.06 1.19 15.29 0 12 0 7.21 0 3.07 2.77 1.06 6.32l4.06 3.14c.97-2.9 3.68-5.06 6.88-5.06z"
                />
              </Box>
            }
            sx={{
              py: 1.25,
              fontSize: 16,
              bgcolor: '#FFFFFF',
              color: 'text.primary',
              borderColor: 'divider',
              '&:hover': { bgcolor: 'background.default', borderColor: 'primary.main' },
            }}
          >
            구글로 로그인
          </Button>
        </Stack>

        {/* 회원가입 안내 */}
        <Stack alignItems="center" sx={{ mt: 3 }}>
          <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
            아직 계정이 없으신가요?{' '}
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={(e)=> {
                navigate("/join");
              }}
              sx={{ fontWeight: 700, color: 'primary.dark' }}
            >
              회원가입
            </Link>
          </Typography>
        </Stack>
      </Card>
    </Box>
  );
}