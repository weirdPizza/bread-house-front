import { Container, Typography, Box, Avatar, Grid, Paper, Stack } from '@mui/material';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

function MyPage() {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const token = localStorage.getItem("token"); // 로컬 스토리지에서 토큰 꺼내기
  const dToken = jwtDecode(token); // 디코딩
  console.log(dToken); // 데이터 확인

  // const [name, setName] = useState();
  // const [follower, setFollower] = useState();
  // const [following, setFollowing] = useState();
  // const [cnt, setCnt] = useState();
  // const [intro, setIntro] = useState();

  const [info, setInfo] = useState({});
  
  useEffect(()=>{
    fetch(`${serverUrl}/user/${dToken.userId}`)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        // setName(data.info.NAME);
        // setFollower(data.info.FOLLOWER);
        // setFollowing(data.info.FOLLOWING);
        // setCnt(data.info.CNT);
        // setIntro(data.info.INTRO);
        setInfo(data.info);
        console.log(info);
      })
  }, [])

  return (
    <Container maxWidth="md" disableGutters>
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3 }}>

        <Stack spacing={1} alignItems="center" sx={{ mb: 3 }}>
          <Avatar
            alt="프로필 이미지"
            src="/images/breakfast.jpg"
            sx={{ width: 100, height: 100, mb: 1 }}
          />
          <Typography variant="h5">{info.NAME}</Typography>
          <Typography variant="body2" color="text.secondary">@{dToken.userId}</Typography>
        </Stack>

        <Grid container spacing={2} textAlign="center">
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">팔로워</Typography>
            <Typography variant="body1">{info.FOLLOWER}</Typography>
          </Grid>
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">팔로잉</Typography>
            <Typography variant="body1">{info.FOLLOWING}</Typography>
          </Grid>
          <Grid size={4}>
            <Typography variant="body1" fontWeight="medium">게시물</Typography>
            <Typography variant="body1">{info.CNT}</Typography>
          </Grid>
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>내 소개</Typography>
          <Typography variant="body1">
            {info.INTRO}
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default MyPage;
