import React, { useState, useMemo } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Box,
  Card,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  InputAdornment,
  IconButton,
  Alert,
  Link,
  Chip,
  Snackbar,
  CircularProgress,
} from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useNavigate } from 'react-router';

const bakeryTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#C87D32',
      dark: '#A96523',
      light: '#F6ECE0',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAF7F2',
      paper: '#FFFDFA',
    },
    text: {
      primary: '#2A2118',
      secondary: '#7A6C5D',
    },
    divider: '#EAE2D6',
  },
  typography: {
    fontFamily: [
      'Pretendard',
      '-apple-system',
      'BlinkMacSystemFont',
      'system-ui',
      'sans-serif',
    ].join(','),
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#FAF7F2',
          backgroundImage:
            'linear-gradient(to right, rgba(200, 125, 50, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(200, 125, 50, 0.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFDFA',
          border: '1px solid #EAE2D6',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(42, 33, 24, 0.04)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
        },
      },
    },
  },
});
const serverUrl = import.meta.env.VITE_SERVER_URL;

const INTEREST_TAGS = [
  '#소금빵',
  '#사워도우',
  '#크루아상',
  '#식빵',
  '#버터동굴',
  '#디저트',
  '#홈베이킹',
  '#피드백환영',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 100 }, (_, i) => CURRENT_YEAR - i);
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export function Signup({ onSignupSuccess }) {
  const [form, setForm] = useState({
    userId: '',
    pwd: '',
    pwdConfirm: '',
    nickname: '',
    email: '',
    birthYear: '',
    birthMonth: '',
    birthDay: '',
  });
  const [selectedTags, setSelectedTags] = useState([]);
  const [showPw, setShowPw] = useState(false);
  const [showPwConfirm, setShowPwConfirm] = useState(false);

  const [idCheckStatus, setIdCheckStatus] = useState(null);
  const [checkingId, setCheckingId] = useState(false);

  // 1: 인증요청, 2: 인증확인(코드 입력), 3: 인증완료
  const [code, setCode] = useState('');
  const [emailStatus, setEmailStatus] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const navigate = useNavigate();

  const days = useMemo(() => {
    const year = Number(form.birthYear) || CURRENT_YEAR;
    const month = Number(form.birthMonth) || 1;
    const maxDay = form.birthMonth ? new Date(year, month, 0).getDate() : 31;
    return Array.from({ length: maxDay }, (_, i) => i + 1);
  }, [form.birthYear, form.birthMonth]);

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;

    setForm((prev) => {
      const next = { ...prev, [field]: value };

      if ((field === 'birthYear' || field === 'birthMonth') && prev.birthDay) {
        const y = Number(next.birthYear) || CURRENT_YEAR;
        const m = Number(next.birthMonth) || 1;
        const maxDay = next.birthMonth ? new Date(y, m, 0).getDate() : 31;
        if (Number(prev.birthDay) > maxDay) {
          next.birthDay = '';
        }
      }

      return next;
    });

    if (field === 'userId') {
      setIdCheckStatus(null);
    }
    if (field === 'email' && emailStatus !== 1) {
      setEmailStatus(1);
      setCode('');
    }
    if (error) setError('');
  };

  const handleToggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleCheckUserId = async () => {
    const trimmed = form.userId.trim();
    if (!trimmed) {
      setError('먼저 아이디를 입력해 주세요.');
      return;
    }
    if (trimmed.length < 4) {
      setError('아이디는 4자 이상 입력해 주세요.');
      return;
    }

    try {
      setError('');
      setCheckingId(true);
      const res = await fetch(
        `${serverUrl}/user/check?userId=${encodeURIComponent(trimmed)}`
      );
      const data = await res.json();
      if (data.checkResult) {
        setIdCheckStatus('taken');
      } else {
        setIdCheckStatus('available');
      }
    } catch {
      setError('아이디 중복확인 중 서버와 연결할 수 없습니다.');
    } finally {
      setCheckingId(false);
    }
  };

  const handleCheckEmail = () => {
    setError('');

    if (emailStatus === 1) {
      if (!EMAIL_REGEX.test(form.email.trim())) {
        setError('올바른 이메일 형식으로 입력해 주세요.');
        return;
      }
      fetch(`${serverUrl}/user/email/send`,{
        method:"POST",
        headers: {"Content-type" : "application/json"},
        body : JSON.stringify({email : form.email})
      })
        .then(res => res.json())
        .then(data=> {
          console.log(data);
          alert(data.message);
          if(data.success){
            setCode('');
            setEmailStatus(2);
          }
        })
    } else if (emailStatus === 2) {
      if (code.length !== 6) {
        setError('6자리 인증코드를 입력해 주세요.');
        return;
      }
      fetch(`${serverUrl}/user/email/verify`,{
        method:"POST",
        headers: {"Content-type" : "application/json"},
        body : JSON.stringify({email : form.email, code})
      })
        .then(res => res.json())
        .then(data=> {
          console.log(data);
          alert(data.message);
          if(data.success) {
            setEmailStatus(3);
          }
        })
    }
  };

  const hasPwdConfirm = form.pwdConfirm.length > 0;
  const pwdMatches = form.pwd === form.pwdConfirm;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (
      !form.userId.trim() ||
      !form.pwd ||
      !form.pwdConfirm ||
      !form.nickname.trim() ||
      !form.email.trim() ||
      !form.birthYear ||
      !form.birthMonth ||
      !form.birthDay
    ) {
      setError('필수 입력 항목을 모두 입력해 주세요.');
      return;
    }

    if (form.userId.trim().length < 4) {
      setError('아이디는 4자 이상 입력해 주세요.');
      return;
    }

    if (idCheckStatus !== 'available') {
      setError('아이디 중복확인을 완료해 주세요.');
      return;
    }

    if (form.pwd.length < 6) {
      setError('비밀번호는 6자 이상 입력해 주세요.');
      return;
    }

    if (!pwdMatches) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (!EMAIL_REGEX.test(form.email.trim())) {
      setError('올바른 이메일 형식으로 입력해 주세요.');
      return;
    }

    if (emailStatus !== 3) {
      setError('이메일 인증을 완료해 주세요.');
      return;
    }

    try {
      setLoading(true);

      const birth = `${form.birthYear}-${String(form.birthMonth).padStart(
        2,
        '0'
      )}-${String(form.birthDay).padStart(2, '0')}`;

      const payload = {
        userId: form.userId.trim(),
        pwd: form.pwd,
        nickname: form.nickname.trim(),
        email: form.email.trim(),
        birth,
        likeTags: selectedTags,
      };

      const res = await fetch(`${serverUrl}/user/join`, {
        method: 'POST',
        headers: { 'Content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        alert(`${payload.nickname}님, 빵하우스 가입이 완료됐어요! 로그인해 주세요.`);
        if (onSignupSuccess) onSignupSuccess(payload);
        navigate('/');
      } else {
        setError(data.message || '회원가입에 실패했습니다.');
      }
    } catch {
      setError('서버와 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  const subButtonSx = {
    flexShrink: 0,
    px: 2,
    fontSize: 14,
    whiteSpace: 'nowrap',
    border: '1px solid #DEC6AA',
    color: '#2A2118',
    bgcolor: '#F3E3D2',
    boxShadow: 'none',
    '&:hover': {
      bgcolor: '#E7CFAF',
      boxShadow: 'none',
    },
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        bgcolor: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        px: 2,
        py: { xs: 9, sm: 6 },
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
          height: 'auto',
          display: 'block',
        }}
      />

      <Card sx={{ width: '100%', maxWidth: 460, p: { xs: 3, sm: 4 } }}>
        <Stack alignItems="center" spacing={0.8} sx={{ mb: 3 }}>
          <Typography
            component="h1"
            sx={{
              fontSize: 22,
              fontWeight: 800,
              color: 'text.primary',
              letterSpacing: '-0.02em',
            }}
          >
            회원가입
          </Typography>
          <Typography
            sx={{
              fontSize: 14,
              color: 'text.secondary',
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            베이킹을 사랑하는 친구들과 함께 시작해보세요.
          </Typography>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 2, fontSize: 14 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            {/* 1. 아이디 (USER_ID) + 중복확인 */}
            <Box>
              <Stack direction="row" spacing={1} alignItems="stretch">
                <TextField
                  label="아이디"
                  fullWidth
                  required
                  placeholder="4자 이상 입력"
                  value={form.userId}
                  onChange={handleChange('userId')}
                  autoComplete="username"
                  sx={{ bgcolor: 'background.default' }}
                />
                <Button
                  type="button"
                  variant="contained"
                  onClick={handleCheckUserId}
                  disabled={checkingId}
                  sx={subButtonSx}
                >
                  {checkingId ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : (
                    '중복확인'
                  )}
                </Button>
              </Stack>

              {idCheckStatus === 'available' && (
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={0.5}
                  sx={{ mt: 0.75, ml: 0.5 }}
                >
                  <CheckCircleRoundedIcon
                    sx={{ fontSize: 15, color: '#2D6A3E' }}
                  />
                  <Typography sx={{ fontSize: 13, color: '#2D6A3E' }}>
                    사용 가능한 아이디입니다.
                  </Typography>
                </Stack>
              )}
              {idCheckStatus === 'taken' && (
                <Typography
                  sx={{ fontSize: 13, color: '#B34B32', mt: 0.75, ml: 0.5 }}
                >
                  이미 사용 중인 아이디입니다.
                </Typography>
              )}
            </Box>

            {/* 2. 비밀번호 (PWD) */}
            <TextField
              label="비밀번호"
              type={showPw ? 'text' : 'password'}
              fullWidth
              required
              placeholder="6자 이상 입력"
              value={form.pwd}
              onChange={handleChange('pwd')}
              autoComplete="new-password"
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

            {/* 3. 비밀번호 확인 */}
            <TextField
              label="비밀번호 확인"
              type={showPwConfirm ? 'text' : 'password'}
              fullWidth
              sx={{ bgcolor: 'background.default' }}
              required
              placeholder="비밀번호를 한 번 더 입력"
              value={form.pwdConfirm}
              onChange={handleChange('pwdConfirm')}
              autoComplete="new-password"
              error={hasPwdConfirm && !pwdMatches}
              helperText={
                hasPwdConfirm
                  ? pwdMatches
                    ? '비밀번호가 일치합니다.'
                    : '비밀번호가 일치하지 않습니다.'
                  : ''
              }
              FormHelperTextProps={{
                sx: {
                  fontSize: 13,
                  color: hasPwdConfirm && pwdMatches ? '#2D6A3E' : undefined,
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => setShowPwConfirm((prev) => !prev)}
                      aria-label="비밀번호 확인 표시 전환"
                      sx={{ color: 'text.secondary' }}
                    >
                      {showPwConfirm ? (
                        <VisibilityOffRoundedIcon fontSize="small" />
                      ) : (
                        <VisibilityRoundedIcon fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* 4. 닉네임 (NICKNAME) */}
            <TextField
              label="닉네임"
              fullWidth
              required
              value={form.nickname}
              onChange={handleChange('nickname')}
              sx={{ bgcolor: 'background.default' }}
            />

            {/* 5. 이메일 (EMAIL) */}
            <Stack direction="row" spacing={1} alignItems="stretch">
              {emailStatus === 2 ? (
                <TextField
                  label="인증코드"
                  type="text"
                  fullWidth
                  required
                  placeholder="6자리 숫자 입력"
                  value={code}
                  onChange={(e) => {
                    const onlyNums = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setCode(onlyNums);
                    if (error) setError('');
                  }}
                  autoComplete="one-time-code"
                  inputProps={{ inputMode: 'numeric', maxLength: 6 }}
                  sx={{ bgcolor: 'background.default' }}
                />
              ) : (
                <TextField
                  label="이메일"
                  type="email"
                  fullWidth
                  required
                  placeholder="example@email.com"
                  disabled={emailStatus === 3}
                  value={form.email}
                  onChange={handleChange('email')}
                  autoComplete="email"
                  sx={{ bgcolor: 'background.default' }}
                />
              )}

              <Button
                type="button"
                variant="contained"
                onClick={handleCheckEmail}
                disabled={emailStatus === 3}
                sx={subButtonSx}
              >
                {emailStatus === 1
                  ? '인증요청'
                  : emailStatus === 2
                  ? '인증확인'
                  : '인증완료'}
              </Button>
            </Stack>

            {/* 6. 생년월일 (BIRTH) */}
            <Box>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'text.secondary',
                  mb: 1,
                }}
              >
                생년월일 *
              </Typography>
              <Stack direction="row" spacing={1.25}>
                <TextField
                  select
                  label="년"
                  fullWidth
                  required
                  value={form.birthYear}
                  onChange={handleChange('birthYear')}
                  sx={{ bgcolor: 'background.default', flex: 1.3 }}
                >
                  {YEARS.map((year) => (
                    <MenuItem key={year} value={year}>
                      {year}년
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  label="월"
                  fullWidth
                  required
                  value={form.birthMonth}
                  onChange={handleChange('birthMonth')}
                  sx={{ bgcolor: 'background.default', flex: 1 }}
                >
                  {MONTHS.map((month) => (
                    <MenuItem key={month} value={month}>
                      {month}월
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  select
                  label="일"
                  fullWidth
                  required
                  value={form.birthDay}
                  onChange={handleChange('birthDay')}
                  sx={{ bgcolor: 'background.default', flex: 1 }}
                >
                  {days.map((day) => (
                    <MenuItem key={day} value={day}>
                      {day}일
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>
            </Box>

            {/* 7. 관심 태그 (TBL_USER_LIKE_TAG) */}
            <Box sx={{ pt: 0.5 }}>
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'text.secondary',
                  mb: 1,
                }}
              >
                관심 태그 (선택)
              </Typography>
              <Stack direction="row" flexWrap="wrap" gap={0.85}>
                {INTEREST_TAGS.map((tag) => {
                  const selected = selectedTags.includes(tag);
                  return (
                    <Chip
                      key={tag}
                      label={tag}
                      clickable
                      onClick={() => handleToggleTag(tag)}
                      sx={{
                        fontSize: 13.5,
                        fontWeight: 600,
                        bgcolor: selected
                          ? 'text.primary'
                          : 'background.default',
                        color: selected ? 'background.paper' : 'text.secondary',
                        border: '1px solid',
                        borderColor: selected ? 'text.primary' : 'divider',
                        '&:hover': {
                          bgcolor: selected ? 'text.primary' : 'primary.light',
                          color: selected ? 'background.paper' : 'text.primary',
                        },
                      }}
                    />
                  );
                })}
              </Stack>
            </Box>

            {/* 가입 버튼 */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 1,
                py: 1.4,
                fontSize: 16,
                bgcolor: 'text.primary',
                color: 'background.paper',
                boxShadow: 'none',
                '&:hover': { bgcolor: '#3D3023', boxShadow: 'none' },
              }}
            >
              {loading ? (
                <Stack direction="row" alignItems="center" spacing={1}>
                  <CircularProgress size={16} sx={{ color: 'background.paper' }} />
                  <span>가입 처리 중...</span>
                </Stack>
              ) : (
                '회원가입'
              )}
            </Button>
          </Stack>
        </Box>

        <Stack alignItems="center" sx={{ mt: 3 }}>
          <Typography sx={{ fontSize: 14, color: 'text.secondary' }}>
            이미 계정이 있으신가요?{' '}
            <Link
              component="button"
              type="button"
              underline="hover"
              onClick={() => navigate('/')}
              sx={{ fontWeight: 700, color: 'primary.dark' }}
            >
              로그인
            </Link>
          </Typography>
        </Stack>
      </Card>

      <Snackbar
        open={toast.open}
        autoHideDuration={2600}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{
            borderRadius: '8px',
            bgcolor: 'text.primary',
            color: 'background.paper',
            fontSize: 14,
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={bakeryTheme}>
      <CssBaseline />
      <Signup />
    </ThemeProvider>
  );
}