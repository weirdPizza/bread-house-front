import {
  TextField, Button, Container, Typography, Stack, InputLabel,
  FormControl, Select, MenuItem, Box,
} from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router';

function Register() {
  const serverUrl = import.meta.env.VITE_SERVER_URL;
  const token = localStorage.getItem("token"); // 로컬 스토리지에서 토큰 꺼내기
  const dToken = jwtDecode(token); // 디코딩
  const navigate = useNavigate();

  let [title, setTitle] = useState();
  let [content, setContent] = useState();
  const [files, setFile] = useState();

  const imgSelect = (event) => {
    const files = event.target.files;
    setFile(files);
  };

  useEffect(()=>{
    if(dToken.userId == null || dToken.userId == undefined || dToken == "") {
      // dToken 존재하지 않으면 로그인 안된 상태라 등록 불가능
      // 피드로 튕기기
      alert("로그인 후 등록이 가능합니다.");
      navigate("/feed");
    }
  },[])


  function fnRegister() {
    if (!content.trim() || !title.trim()) {
            alert("제목 또는 내용을 입력해주세요.");
            return;
        }

        const formData = new FormData();

        // 1. 게시글 내용 추가
        formData.append("content", content);
        formData.append("userId", dToken.userId);
        formData.append("title", title);

        // 2. 선택한 파일이 있다면 추가
        if (files) {
            for (let i = 0; i < files.length; i++) {
                formData.append("file", files[i]);
            }
        }


        // 3. 게시글 내용과 파일을 함께 전송
        fetch(`${serverUrl}/feed`, {
            method: "POST",
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                alert(data.message);
                navigate("/feed");
            } else {
                alert(data.message || "등록에 실패했습니다.");
            }
        })
        .catch(err => {
            console.error(err);
            alert("에러가 발생했습니다.");
        })
    }

  


  return (
    <Container maxWidth="sm" disableGutters>
      <Stack spacing={2.5}>
        <Typography variant="h4" textAlign="center">
          등록
        </Typography>

        <FormControl fullWidth>
          <InputLabel id="category-label">카테고리</InputLabel>
          <Select labelId="category-label" id="category" defaultValue="" label="카테고리">
            <MenuItem value={1}>일상</MenuItem>
            <MenuItem value={2}>여행</MenuItem>
            <MenuItem value={3}>음식</MenuItem>
          </Select>
        </FormControl>

        <TextField label="제목" value={title} onChange={(e)=>{
          setTitle(e.target.value);
        }} fullWidth />
        <TextField label="내용" value={content} onChange={(e)=>{
          setContent(e.target.value);
        }} fullWidth multiline rows={4} />

        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ minWidth: 0 }}>
          <PhotoCamera color="primary" />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography component="label" htmlFor="file-upload" variant="body2" sx={{ display: 'block', mb: 1 }}>
              첨부할 파일 선택
            </Typography>
            <Box
              component="input"
              id="file-upload"
              type="file"
              accept="image/*"
              sx={{
                width: '100%',
                font: 'inherit',
                color: 'text.secondary',
                '&::file-selector-button': {
                  font: 'inherit',
                  border: '1px solid',
                  borderColor: 'primary.main',
                  borderRadius: 1,
                  color: 'primary.main',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  p: 1,
                  mr: 1,
                },
              }}
              onChange={imgSelect}
            />
          </Box>
        </Stack>

        <Button variant="contained" onClick={fnRegister} fullWidth>
          등록하기
        </Button>
      </Stack>
    </Container>
  );
}

export default Register;
