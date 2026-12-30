import { TextField, Button, Container, Typography, Stack, Link } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router';
import useInput from '../hooks/useInput';

function Join() {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  let userId = useInput();
  let pwd = useInput();
  let name = useInput();
  const navigate = useNavigate();
  
  return (
    <Container maxWidth="xs">
      <Stack spacing={2.5}>
        <Typography variant="h4" textAlign="center">
          회원가입
        </Typography>

        <TextField label="아이디" value={userId.value} autoComplete="아이디" onChange={userId.handleChange} fullWidth />
        <TextField label="비밀번호" value={pwd.value} type="password" autoComplete="비밀번호" onChange={pwd.handleChange} fullWidth />
        <TextField label="이름" value={name.value} autoComplete="이름" onChange={name.handleChange} fullWidth />

        <Button variant="contained" onClick={()=>{
          let param = {
            userId : userId.value,
            pwd: pwd.value, 
            name : name.value
          }
          fetch(`${serverUrl}/user/join`, {
            method : "POST",
            headers : {"Content-type" : "application/json"},
            body : JSON.stringify(param)
          })
            .then(res => res.json())
            .then(data => {
              alert(data.message);
              if(data.success){
                navigate("/");
                // 회원가입 성공 시 로그인 페이지로 이동
              }
            })
        }} fullWidth>
          회원가입
        </Button>

        <Typography variant="body2" textAlign="center">
          이미 회원이라면?{' '}
          <Link component={RouterLink} to="/">
            로그인
          </Link>
        </Typography>
      </Stack>
    </Container>
  );
}

export default Join;
