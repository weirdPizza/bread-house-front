import React, { useState, useRef, useMemo } from 'react';
import {
  Box,
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  Avatar,
  Chip,
  IconButton,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Divider,
  Typography,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded';
import MoreHorizRoundedIcon from '@mui/icons-material/MoreHorizRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';

const FILTER_TAGS = [
  '전체',
  '#소금빵',
  '#사워도우',
  '#크루아상',
  '#식빵',
  '#버터동굴',
  '#실패기록',
  '#피드백환영',
];

const FALLBACK_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23F6ECE0'/%3E%3Cstop offset='100%25' stop-color='%23E7D4BC'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23g)'/%3E%3Ctext x='50%25' y='46%25' dominant-baseline='middle' text-anchor='middle' font-size='64'%3E%F0%9F%A5%90%3C/text%3E%3Ctext x='50%25' y='62%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%237A6A58'%3EBakeLog %EC%98%A4%EB%B8%90 %EA%B8%B0%EB%A1%9D%3C/text%3E%3C/svg%3E";

const SAMPLE_PHOTOS = [
  {
    label: '크루아상',
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: '사워도우',
    url: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: '식빵',
    url: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: '아티장 브레드',
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
  },
];

const INITIAL_POSTS = [
  {
    id: 1,
    author: '오븐앞민지',
    handle: '@minji_bakes',
    avatarBg: '#EFE1CF',
    avatarText: '민',
    time: '2시간 전',
    following: false,
    title: '버터 동굴 제대로 뚫린 오늘의 소금빵',
    body: '2차 발효 온도를 2도 정도 올렸더니 식감이 훨씬 퐁신해졌어요.\n겉은 바삭하고 밑면은 버터에 튀겨진 듯 고소해서 만족스러웠습니다.\n오븐 예열을 넉넉히 해둔 게 확실히 굽색에 도움이 됐네요!',
    specs: {
      hydration: '68%',
      oven: '210°C / 14분',
      fermentation: '2차 50m',
      status: '성공',
    },
    tags: ['#소금빵', '#버터동굴'],
    images: [
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=80',
    ],
    likes: 342,
    liked: false,
    saved: false,
    comments: [
      {
        id: 101,
        user: '르방연구실',
        text: '굽색이 정말 예쁘게 나왔어요! 발효버터는 몇 g 쓰셨나요?',
        time: '1시간 전',
      },
      {
        id: 102,
        user: '새벽반죽러',
        text: '밑면 바삭한 소리가 여기까지 들리는 것 같아요.',
        time: '35분 전',
      },
    ],
  },
  {
    id: 2,
    author: '르방연구실',
    handle: '@levain_lab',
    avatarBg: '#E4CEB4',
    avatarText: '르',
    time: '5시간 전',
    following: true,
    title: '16시간 저온숙성 고수분 사워도우 단면 체크',
    body: '칼집 넣을 때 조금 떨렸는데 다행히 크러스트가 예쁘게 벌어졌어요.\n산미는 부드럽고 구수한 향이 확 올라옵니다. 다음 배치에서는 수분율을 78%까지 올려볼 예정이에요.',
    specs: {
      hydration: '75%',
      oven: '240°C / 35분',
      fermentation: '저온 16h',
      status: '성공',
    },
    tags: ['#사워도우'],
    images: [
      'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=1000&q=80',
    ],
    likes: 218,
    liked: true,
    saved: true,
    comments: [
      {
        id: 201,
        user: '오븐앞민지',
        text: '기공이 예술이네요! 스팀은 어떤 방식으로 주셨어요?',
        time: '3시간 전',
      },
    ],
  },
  {
    id: 3,
    author: '새벽반죽러',
    handle: '@dawn_dough',
    avatarBg: '#F2E5D5',
    avatarText: '새',
    time: '어제',
    following: false,
    title: '우유식빵 윗면이 너무 과하게 갈라졌어요',
    body: '비 오는 날이라 반죽이 조금 질어진 걸까, 아니면 2차 발효를 덜 하고 오븐에 넣은 걸까요?\n결 자체는 괜찮은데 모양이 아쉬워서 기록해 둡니다. 원인 아시는 분 피드백 환영해요!',
    specs: {
      hydration: '70%',
      oven: '180°C / 28분',
      fermentation: '2차 40m',
      status: '실패',
    },
    tags: ['#식빵', '#실패기록', '#피드백환영'],
    images: [
      'https://images.unsplash.com/photo-1598373182133-52452f7691ef?auto=format&fit=crop&w=1000&q=80',
    ],
    likes: 94,
    liked: false,
    saved: false,
    comments: [
      {
        id: 301,
        user: '르방연구실',
        text: '발효가 살짝 부족할 때 오븐 스프링이 한쪽으로 터지곤 해요. 다음엔 10분만 더 발효해 보세요!',
        time: '14시간 전',
      },
    ],
  },
  {
    id: 4,
    author: '버터결기록',
    handle: '@layer_note',
    avatarBg: '#EAD7C0',
    avatarText: '버',
    time: '2일 전',
    following: false,
    title: '실온 24도에서 도전한 27겹 크루아상',
    body: '버터가 녹을까 봐 중간에 냉장 휴지를 세 번 넣었습니다.\n다행히 옆면 결이 무너지지 않고 잘 올라왔어요. 혹시 반죽 밀 때 팁이 더 있으실까요?',
    specs: {
      hydration: '55%',
      oven: '200°C / 18분',
      fermentation: '2차 2h',
      status: '질문',
    },
    tags: ['#크루아상', '#피드백환영'],
    images: [
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
    ],
    likes: 176,
    liked: false,
    saved: false,
    comments: [],
  },
];

function getStatusChipProps(status) {
  if (status === '성공') {
    return {
      label: '성공',
      sx: {
        bgcolor: '#E9F5EC',
        color: '#2D6A3E',
        fontWeight: 700,
        height: 22,
        fontSize: 11,
        borderRadius: '6px',
      },
    };
  }
  if (status === '실패') {
    return {
      label: '실패',
      sx: {
        bgcolor: '#FCECE7',
        color: '#B34B32',
        fontWeight: 700,
        height: 22,
        fontSize: 11,
        borderRadius: '6px',
      },
    };
  }
  return {
    label: '질문',
    sx: {
      bgcolor: '#F6ECE0',
      color: '#A96523',
      fontWeight: 700,
      height: 22,
      fontSize: 11,
      borderRadius: '6px',
    },
  };
}

// 카드 본문 미리보기 (2줄 기준 자르고 끝에 "...더 보기"를 인라인으로 붙임)
const PREVIEW_MAX_LENGTH = 72;

function getPreviewText(body) {
  const flat = (body || '').replace(/\n+/g, ' ').trim();
  const isLong = body.split('\n').length > 2 || flat.length > PREVIEW_MAX_LENGTH;
  if (!isLong) {
    return { text: flat, truncated: false };
  }
  return {
    text: flat.slice(0, PREVIEW_MAX_LENGTH).trimEnd(),
    truncated: true,
  };
}

export default function Feed({ activeNav = 'home', onChangeNav }) {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeTag, setActiveTag] = useState('전체');

  const [carouselIdx, setCarouselIdx] = useState({});
  const [modalCommentDraft, setModalCommentDraft] = useState('');

  // 상세 보기 모달 대상 게시글 ID
  const [detailPostId, setDetailPostId] = useState(null);
  const modalCommentInputRef = useRef(null);

  // const [writeOpen, setWriteOpen] = useState(false);
  // const [formTitle, setFormTitle] = useState('');
  // const [formTags, setFormTags] = useState('');
  // const [formHydration, setFormHydration] = useState('');
  // const [formOven, setFormOven] = useState('');
  // const [formFermentation, setFormFermentation] = useState('');
  // const [formStatus, setFormStatus] = useState('성공');
  // const [formBody, setFormBody] = useState('');
  // const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const detailPost = useMemo(
    () => posts.find((p) => p.id === detailPostId) || null,
    [posts, detailPostId]
  );

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      if (activeNav === 'saved' && !post.saved) return false;
      if (activeTag !== '전체' && !post.tags.includes(activeTag)) return false;
      return true;
    });
  }, [posts, activeNav, activeTag]);

  const handleResetFilters = () => {
    if (onChangeNav) onChangeNav('home');
    setActiveTag('전체');
  };

  // 모달 열기 (focusComment가 true면 댓글 입력창으로 자동 포커스)
  const openDetailModal = (postId, focusComment = false) => {
    setDetailPostId(postId);
    if (focusComment) {
      setTimeout(() => {
        if (modalCommentInputRef.current) {
          modalCommentInputRef.current.focus();
        }
      }, 120);
    }
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p
      )
    );
  };

  const toggleSave = (id) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextSaved = !p.saved;
        showToast(nextSaved ? '북마크에 저장했어요.' : '북마크를 해제했어요.');
        return { ...p, saved: nextSaved };
      })
    );
  };

  const moveCarousel = (id, dir, total) => {
    setCarouselIdx((prev) => {
      const current = prev[id] || 0;
      return { ...prev, [id]: (current + dir + total) % total };
    });
  };

  const handleAddModalComment = (e) => {
    e.preventDefault();
    if (!detailPost) return;
    const text = modalCommentDraft.trim();
    if (!text) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === detailPost.id
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: Date.now(), user: '나(홈베이커)', text, time: '방금 전' },
              ],
            }
          : p
      )
    );
    setModalCommentDraft('');
    showToast('댓글이 등록되었습니다.');
  };

  const handleShare = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(() => {});
      }
    } catch {
      // 클립보드 미지원 환경 무시
    }
    showToast('링크가 복사되었습니다.');
  };

  // const handleCreatePost = (e) => {
  //   e.preventDefault();
  //   if (!formTitle.trim() || !formBody.trim()) return;

  //   const parsedTags = formTags
  //     .split(',')
  //     .map((t) => t.trim())
  //     .filter(Boolean)
  //     .map((t) => (t.startsWith('#') ? t : `#${t}`));

    // const newPost = {
    //   id: Date.now(),
    //   author: '나(홈베이커)',
    //   handle: '@my_oven',
    //   avatarBg: '#F6ECE0',
    //   avatarText: '나',
    //   time: '방금 전',
    //   following: false,
    //   title: formTitle.trim(),
    //   body: formBody.trim(),
    //   specs: {
    //     hydration: formHydration.trim() || '-',
    //     oven: formOven.trim() || '-',
    //     fermentation: formFermentation.trim() || '-',
    //     status: formStatus,
    //   },
    //   tags: parsedTags.length ? parsedTags : ['#소금빵'],
    //   images: [SAMPLE_PHOTOS[selectedPhotoIdx].url],
    //   likes: 0,
    //   liked: false,
    //   saved: false,
    //   comments: [],
    // };

    // setPosts((prev) => [newPost, ...prev]);
    // setFormTitle('');
    // setFormTags('');
    // setFormHydration('');
    // setFormOven('');
    // setFormFermentation('');
    // setFormStatus('성공');
    // setFormBody('');
    // setSelectedPhotoIdx(0);
    // setWriteOpen(false);
    // handleResetFilters();
    // showToast('새 베이킹 기록이 피드에 등록되었어요!');
  // };

  return (
    <Box sx={{ maxWidth: 680, mx: 'auto', width: '100%', pb: 8 }}>
      {/* 상단 Sticky 헤더 (배경색 없이 투명 처리하여 theme.js 배경이 그대로 보임) */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          bgcolor: 'transparent',
          backdropFilter: 'blur(6px)',
          borderBottom: '1px solid #EAE2D6',
          pt: 1,
          pb: 1.5,
          mb: 2.5,
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 1 },
        }}
      >
        <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={1}>
          {/* 태그 필터 칩 */}
          <Stack
            direction="row"
            spacing={1}
            sx={{
              flex: 1,
              minWidth: 0,
              overflowX: 'auto',
              py: 0.25,
              '&::-webkit-scrollbar': { display: 'none' },
              scrollbarWidth: 'none',
            }}
          >
            {FILTER_TAGS.map((tag) => {
              const selected = activeNav === 'home' && activeTag === tag;
              return (
                <Chip
                  key={tag}
                  label={tag}
                  clickable
                  onClick={() => {
                    setActiveTag(tag);
                    if (activeNav === 'saved' && onChangeNav) onChangeNav('home');
                  }}
                  sx={{
                    flexShrink: 0,
                    borderRadius: '8px',
                    fontWeight: 600,
                    fontSize: 12.5,
                    bgcolor: selected ? '#2A2118' : '#FFFDFA',
                    color: selected ? '#FFFFFF' : '#7A6C5D',
                    border: selected ? '1px solid #2A2118' : '1px solid #EAE2D6',
                    '&:hover': {
                      bgcolor: selected ? '#2A2118' : '#F6ECE0',
                      color: selected ? '#FFFFFF' : '#2A2118',
                    },
                  }}
                />
              );
            })}
          </Stack>
        </Stack>
      </Box>

      {/* 활성 필터 안내 바 */}
      {(activeNav === 'saved' || activeTag !== '전체') && (
        <Box
          sx={{
            mb: 2,
            px: 2,
            py: 1.2,
            borderRadius: '8px',
            bgcolor: '#F6ECE0',
            border: '1px solid #E7D5BC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography sx={{ fontSize: 13, fontWeight: 500, color: '#2A2118' }}>
            {activeNav === 'saved'
              ? '북마크에 저장한 베이킹 기록만 모아보고 있어요.'
              : `${activeTag} 태그가 포함된 기록입니다.`}
          </Typography>
          <Button size="small" onClick={handleResetFilters} sx={{ fontWeight: 700, color: '#C87D32' }}>
            전체 보기
          </Button>
        </Box>
      )}

      {/* 피드 카드 리스트 */}
      {filteredPosts.length === 0 ? (
        <Card sx={{ p: 6, textAlign: 'center', borderRadius: '12px' }}>
          <Typography sx={{ fontSize: 40, mb: 1 }}>🥐</Typography>
          <Typography sx={{ fontSize: 16, fontWeight: 700, color: '#2A2118' }}>
            조건에 맞는 베이킹 기록이 없어요
          </Typography>
          <Typography sx={{ fontSize: 13, color: '#7A6A58', mt: 0.5, mb: 2 }}>
            다른 태그를 골라보세요.
          </Typography>
          <Button variant="outlined" onClick={handleResetFilters}>
            전체 피드 보기
          </Button>
        </Card>
      ) : (
        <Stack spacing={2.5}>
          {filteredPosts.map((post) => {
            const idx = carouselIdx[post.id] || 0;
            const multi = post.images.length > 1;
            const preview = getPreviewText(post.body);

            return (
              <Card
                key={post.id}
                sx={{
                  borderRadius: '12px',
                  border: '1px solid #EAE2D6',
                  boxShadow: '0 2px 8px rgba(42, 33, 24, 0.04)',
                  overflow: 'hidden',
                }}
              >
                <CardHeader
                  avatar={
                    <Avatar
                      sx={{
                        bgcolor: post.avatarBg,
                        color: '#2A2118',
                        fontWeight: 700,
                        fontSize: 14,
                        border: '1px solid #EAE2D6',
                      }}
                    >
                      {post.avatarText}
                    </Avatar>
                  }
                  title={
                    <Stack direction="row" alignItems="center" spacing={0.8}>
                      <Typography sx={{ fontSize: 14.5, fontWeight: 700, color: '#2A2118' }}>
                        {post.author}
                      </Typography>
                      <Typography sx={{ fontSize: 12, color: '#7A6A58' }}>
                        {post.handle}
                      </Typography>
                    </Stack>
                  }
                  subheader={
                    <Typography sx={{ fontSize: 11.5, color: '#7A6A58' }}>
                      {post.time}
                    </Typography>
                  }
                  action={
                    <IconButton
                      size="small"
                      onClick={() => openDetailModal(post.id)}
                      aria-label="상세 보기"
                      sx={{ mt: 0.5, mr: 0.5 }}
                    >
                      <MoreHorizRoundedIcon fontSize="small" />
                    </IconButton>
                  }
                  sx={{ pb: 1.5 }}
                />

                {/* 이미지 캐러셀 */}
                <Box sx={{ position: 'relative', mx: 2.5, borderRadius: '8px', overflow: 'hidden', border: '1px solid #EAE2D6' }}>
                  <CardMedia
                    component="img"
                    image={post.images[idx]}
                    alt={post.title}
                    onClick={() => openDetailModal(post.id)}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                    sx={{
                      aspectRatio: '16 / 10',
                      width: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      borderRadius: '8px',
                      cursor: 'pointer',
                    }}
                  />

                  {multi && (
                    <>
                      <IconButton
                        size="small"
                        onClick={() => moveCarousel(post.id, -1, post.images.length)}
                        aria-label="이전 사진"
                        sx={{
                          position: 'absolute',
                          left: 10,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          bgcolor: 'rgba(255,255,255,0.9)',
                          color: '#2A2118',
                          '&:hover': { bgcolor: '#FFFFFF' },
                        }}
                      >
                        <ChevronLeftRoundedIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => moveCarousel(post.id, 1, post.images.length)}
                        aria-label="다음 사진"
                        sx={{
                          position: 'absolute',
                          right: 10,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          bgcolor: 'rgba(255,255,255,0.9)',
                          color: '#2A2118',
                          '&:hover': { bgcolor: '#FFFFFF' },
                        }}
                      >
                        <ChevronRightRoundedIcon />
                      </IconButton>
                      <Box
                        sx={{
                          position: 'absolute',
                          right: 12,
                          top: 12,
                          bgcolor: 'rgba(42,33,24,0.68)',
                          color: '#FFFFFF',
                          px: 1.2,
                          py: 0.3,
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 600,
                        }}
                      >
                        {idx + 1} / {post.images.length}
                      </Box>
                    </>
                  )}
                </Box>

                {multi && (
                  <Stack direction="row" justifyContent="center" spacing={0.75} sx={{ mt: 1.2 }}>
                    {post.images.map((_, i) => (
                      <Box
                        key={i}
                        onClick={() => setCarouselIdx((prev) => ({ ...prev, [post.id]: i }))}
                        sx={{
                          height: 6,
                          width: i === idx ? 18 : 6,
                          borderRadius: 999,
                          bgcolor: i === idx ? '#C87D32' : '#DFD3C3',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      />
                    ))}
                  </Stack>
                )}

                {/* 본문 (글 마지막에 인라인으로 "...더 보기" 추가) */}
                <CardContent sx={{ px: 2.5, pt: 2, pb: 1.5 }}>
                  <Typography
                    onClick={() => openDetailModal(post.id)}
                    sx={{
                      fontSize: 16.5,
                      fontWeight: 700,
                      color: '#2A2118',
                      mb: 0.75,
                      cursor: 'pointer',
                      '&:hover': { color: '#A96523' },
                    }}
                  >
                    {post.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: '#2A2118',
                    }}
                  >
                    {preview.text}
                    {preview.truncated && (
                      <Box
                        component="span"
                        onClick={() => openDetailModal(post.id)}
                        sx={{
                          ml: 0.5,
                          fontSize: 13.5,
                          fontWeight: 600,
                          color: '#7A6C5D',
                          cursor: 'pointer',
                          whiteSpace: 'nowrap',
                          '&:hover': { color: '#C87D32' },
                        }}
                      >
                        ...더 보기
                      </Box>
                    )}
                  </Typography>

                  <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1.4 }}>
                    {post.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        clickable
                        onClick={() => {
                          setActiveTag(tag);
                          if (activeNav === 'saved' && onChangeNav) onChangeNav('home');
                        }}
                        sx={{
                          bgcolor: '#FAF7F2',
                          color: '#A96523',
                          fontWeight: 600,
                          fontSize: 12,
                          '&:hover': { bgcolor: '#F6ECE0' },
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>

                <Divider sx={{ borderColor: '#EAE2D6' }} />

                {/* 액션 바 (댓글 버튼 클릭 시 상세 모달 오픈 + 댓글 입력 포커스) */}
                <CardActions sx={{ px: 2, py: 1, justifyContent: 'space-between' }}>
                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <Button
                      size="small"
                      onClick={() => toggleLike(post.id)}
                      startIcon={
                        post.liked ? (
                          <FavoriteIcon sx={{ color: '#D64B3A' }} />
                        ) : (
                          <FavoriteBorderRoundedIcon />
                        )
                      }
                      sx={{
                        color: post.liked ? '#D64B3A' : '#7A6A58',
                        fontWeight: 600,
                        minWidth: 0,
                        px: 1.2,
                      }}
                    >
                      {post.likes}
                    </Button>

                    <Button
                      size="small"
                      onClick={() => openDetailModal(post.id, true)}
                      startIcon={<ChatBubbleOutlineRoundedIcon />}
                      sx={{
                        color: '#7A6A58',
                        fontWeight: 600,
                        minWidth: 0,
                        px: 1.2,
                      }}
                    >
                      {post.comments.length}
                    </Button>

                    <IconButton size="small" onClick={handleShare} aria-label="공유하기" sx={{ color: '#7A6A58' }}>
                      <ShareOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Stack>

                  <IconButton
                    size="small"
                    onClick={() => toggleSave(post.id)}
                    aria-label="북마크"
                    sx={{ color: post.saved ? '#C87D32' : '#7A6A58' }}
                  >
                    {post.saved ? <BookmarkIcon /> : <BookmarkBorderRoundedIcon />}
                  </IconButton>
                </CardActions>
              </Card>
            );
          })}
        </Stack>
      )}

      {/* 2단 상세 보기 모달 (베이킹 스펙 바는 여기에서만 노출) */}
      <Dialog
        open={!!detailPost}
        onClose={() => setDetailPostId(null)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '12px',
            border: '1px solid #EAE2D6',
            bgcolor: '#FFFDFA',
            overflow: 'hidden',
            height: { xs: '92dvh', md: '86dvh' },
          },
        }}
      >
        {detailPost && (
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* 상단 바 */}
            <Box
              sx={{
                px: 2.5,
                py: 1.5,
                bgcolor: '#FAF7F2',
                borderBottom: '1px solid #EAE2D6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1.25}>
                <Avatar
                  sx={{
                    width: 34,
                    height: 34,
                    bgcolor: detailPost.avatarBg,
                    color: '#2A2118',
                    fontWeight: 700,
                    fontSize: 13,
                    border: '1px solid #EAE2D6',
                  }}
                >
                  {detailPost.avatarText}
                </Avatar>
                <Box>
                  <Stack direction="row" alignItems="center" spacing={0.75}>
                    <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#2A2118' }}>
                      {detailPost.author}
                    </Typography>
                    <Typography sx={{ fontSize: 12, color: '#7A6C5D' }}>
                      {detailPost.time}
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: 11.5, color: '#7A6C5D' }}>
                    {detailPost.handle}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" alignItems="center" spacing={0.5}>
                <IconButton
                  size="small"
                  onClick={() => showToast('게시글 옵션 메뉴는 준비 중이에요!', 'info')}
                  aria-label="더보기 옵션"
                >
                  <MoreHorizRoundedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => setDetailPostId(null)}
                  aria-label="상세 모달 닫기"
                  sx={{
                    bgcolor: '#F3E3D2',
                    color: '#2A2118',
                    borderRadius: '8px',
                    '&:hover': { bgcolor: '#E7CFAF' },
                  }}
                >
                  <CloseRoundedIcon fontSize="small" />
                </IconButton>
              </Stack>
            </Box>

            {/* 본문 2단 영역 */}
            <Box
              sx={{
                flex: 1,
                minHeight: 0,
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1.45fr 0.85fr' },
              }}
            >
              {/* 좌측: 스크롤 가능한 본문 + 스펙 바 + 전체 사진 */}
              <Box
                sx={{
                  overflowY: 'auto',
                  p: { xs: 2.5, sm: 3.5 },
                  borderRight: { md: '1px solid #EAE2D6' },
                  borderBottom: { xs: '1px solid #EAE2D6', md: 'none' },
                  bgcolor: '#FFFDFA',
                }}
              >
                <Typography sx={{ fontSize: 20, fontWeight: 800, color: '#2A2118', mb: 1.5 }}>
                  {detailPost.title}
                </Typography>

                {/* 모달에서만 보이는 베이킹 스펙 바 */}
                <Box
                  sx={{
                    mb: 2.2,
                    px: 1.75,
                    py: 1,
                    borderRadius: '8px',
                    bgcolor: '#FAF7F2',
                    border: '1px solid #EAE2D6',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: 1.2,
                    fontSize: 12,
                    color: '#7A6C5D',
                  }}
                >
                  <Chip {...getStatusChipProps(detailPost.specs.status)} />
                  <Divider orientation="vertical" flexItem sx={{ height: 14, alignSelf: 'center' }} />
                  <span>
                    수분율 <strong style={{ color: '#2A2118' }}>{detailPost.specs.hydration}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    오븐 <strong style={{ color: '#2A2118' }}>{detailPost.specs.oven}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    발효 <strong style={{ color: '#2A2118' }}>{detailPost.specs.fermentation}</strong>
                  </span>
                </Box>

                <Typography
                  sx={{
                    fontSize: 14.5,
                    lineHeight: 1.75,
                    color: '#2A2118',
                    whiteSpace: 'pre-line',
                    mb: 2.5,
                  }}
                >
                  {detailPost.body}
                </Typography>

                <Stack spacing={2} sx={{ mb: 2.5 }}>
                  {detailPost.images.map((imgUrl, i) => (
                    <Box
                      key={`${detailPost.id}-${i}`}
                      component="img"
                      src={imgUrl}
                      alt={`${detailPost.title} 사진 ${i + 1}`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      sx={{
                        width: '100%',
                        borderRadius: '8px',
                        border: '1px solid #EAE2D6',
                        display: 'block',
                        objectFit: 'cover',
                        maxHeight: 420,
                      }}
                    />
                  ))}
                </Stack>

                <Stack direction="row" flexWrap="wrap" gap={0.75}>
                  {detailPost.tags.map((tag) => (
                    <Chip
                      key={tag}
                      label={tag}
                      size="small"
                      clickable
                      onClick={() => {
                        setActiveTag(tag);
                        if (activeNav === 'saved' && onChangeNav) onChangeNav('home');
                        setDetailPostId(null);
                      }}
                      sx={{
                        bgcolor: '#FAF7F2',
                        color: '#A96523',
                        fontWeight: 600,
                        fontSize: 12,
                      }}
                    />
                  ))}
                </Stack>
              </Box>

              {/* 우측: 댓글 리스트 + 댓글 입력 */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  minHeight: 0,
                  bgcolor: '#FAF7F2',
                }}
              >
                <Box
                  sx={{
                    px: 2.5,
                    py: 1.5,
                    borderBottom: '1px solid #EAE2D6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#2A2118' }}>
                    댓글 {detailPost.comments.length}
                  </Typography>
                  <Typography sx={{ fontSize: 11.5, color: '#7A6C5D' }}>
                    피드백 환영
                  </Typography>
                </Box>

                <Box sx={{ flex: 1, overflowY: 'auto', px: 2.5, py: 2 }}>
                  <Stack spacing={1.5}>
                    {detailPost.comments.length === 0 ? (
                      <Typography sx={{ fontSize: 13, color: '#7A6C5D', py: 2 }}>
                        아직 댓글이 없어요. 첫 번째 피드백을 남겨보세요!
                      </Typography>
                    ) : (
                      detailPost.comments.map((c) => (
                        <Box
                          key={c.id}
                          sx={{
                            bgcolor: '#FFFDFA',
                            border: '1px solid #EAE2D6',
                            borderRadius: '8px',
                            p: 1.5,
                          }}
                        >
                          <Stack direction="row" alignItems="center" spacing={0.75}>
                            <Typography sx={{ fontSize: 12.5, fontWeight: 700, color: '#2A2118' }}>
                              {c.user}
                            </Typography>
                            <Typography sx={{ fontSize: 11, color: '#7A6C5D' }}>
                              {c.time}
                            </Typography>
                          </Stack>
                          <Typography sx={{ fontSize: 13, color: '#2A2118', mt: 0.4, lineHeight: 1.55 }}>
                            {c.text}
                          </Typography>
                        </Box>
                      ))
                    )}
                  </Stack>
                </Box>

                <Box
                  component="form"
                  onSubmit={handleAddModalComment}
                  sx={{
                    p: 2,
                    borderTop: '1px solid #EAE2D6',
                    bgcolor: '#FFFDFA',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                  }}
                >
                  <TextField
                    inputRef={modalCommentInputRef}
                    size="small"
                    fullWidth
                    multiline
                    minRows={2}
                    placeholder="댓글 쓰기..."
                    value={modalCommentDraft}
                    onChange={(e) => setModalCommentDraft(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        bgcolor: '#FAF7F2',
                        borderRadius: '8px',
                        fontSize: 13,
                      },
                    }}
                  />
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="small"
                      sx={{
                        bgcolor: '#F3E3D2',
                        color: '#2A2118',
                        border: '1px solid #DEC6AA',
                        boxShadow: 'none',
                        px: 2,
                        '&:hover': { bgcolor: '#E7CFAF', boxShadow: 'none' },
                      }}
                    >
                      댓글 등록
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* 모달 하단 액션 바 */}
            <Box
              sx={{
                px: 2.5,
                py: 1,
                bgcolor: '#FFFDFA',
                borderTop: '1px solid #EAE2D6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexShrink: 0,
              }}
            >
              <Stack direction="row" alignItems="center" spacing={0.5}>
                <Button
                  size="small"
                  onClick={() => toggleLike(detailPost.id)}
                  startIcon={
                    detailPost.liked ? (
                      <FavoriteIcon sx={{ color: '#D64B3A' }} />
                    ) : (
                      <FavoriteBorderRoundedIcon />
                    )
                  }
                  sx={{ color: detailPost.liked ? '#D64B3A' : '#7A6A58', fontWeight: 600 }}
                >
                  좋아요 {detailPost.likes}
                </Button>

                <Button
                  size="small"
                  onClick={() => modalCommentInputRef.current && modalCommentInputRef.current.focus()}
                  startIcon={<ChatBubbleOutlineRoundedIcon />}
                  sx={{ color: '#7A6A58', fontWeight: 600 }}
                >
                  댓글 {detailPost.comments.length}
                </Button>

                <IconButton size="small" onClick={handleShare} aria-label="공유하기" sx={{ color: '#7A6A58' }}>
                  <ShareOutlinedIcon fontSize="small" />
                </IconButton>
              </Stack>

              <IconButton
                size="small"
                onClick={() => toggleSave(detailPost.id)}
                aria-label="북마크"
                sx={{ color: detailPost.saved ? '#C87D32' : '#7A6A58' }}
              >
                {detailPost.saved ? <BookmarkIcon /> : <BookmarkBorderRoundedIcon />}
              </IconButton>
            </Box>
          </Box>
        )}
      </Dialog>


      {/* 토스트 알림 */}
      <Snackbar
        open={toast.open}
        autoHideDuration={2400}
        onClose={() => setToast((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          severity={toast.severity}
          variant="filled"
          sx={{ borderRadius: '8px', bgcolor: '#2A2118', color: '#FFFFFF', fontWeight: 500 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}