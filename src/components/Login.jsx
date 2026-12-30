import { TextField, Button, Container, Typography, Stack, Link } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router';
import useInput from '../hooks/useInput';

function Login() {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const navigate = useNavigate();
  let userId = useInput();
  let pwd = useInput(); 
  return (
    <Container maxWidth="xs">
      <Stack spacing={2.5}>
        <Typography variant="h4" textAlign="center">
          로그인
        </Typography>

        <TextField label="아이디" autoComplete="아이디" value={userId.value} onChange={userId.handleChange} fullWidth />
        <TextField label="비밀번호" type="password" value={pwd.value} onChange={pwd.handleChange} autoComplete="비밀번호" fullWidth />

        <Button variant="contained" onClick={(e)=>{
          let param = {
            userId : userId.value,
            pwd : pwd.value
          }
          fetch(`${serverUrl}/user/login`, {
            method : "POST",
            headers : {"Content-type" : "application/json"},
            body : JSON.stringify(param)
          })
            .then(res => res.json())
            .then(data => {
              console.log(data);
              alert(data.message);
              if(data.success) {
                localStorage.setItem("token", data.token);
                navigate("/feed");
              }
            })
        }} fullWidth>
          로그인
        </Button>

        <Typography variant="body2" textAlign="center">
          아직 회원이 아니신가요?{' '}
          <Link component={RouterLink} to="/join">
            회원가입
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}

export default Login;
