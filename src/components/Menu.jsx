import React, { useState } from 'react';
import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Badge,
  Divider,
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SmartDisplayOutlinedIcon from '@mui/icons-material/SmartDisplayOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderRoundedIcon from '@mui/icons-material/BookmarkBorderRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';

function BreadLogoIcon() {
  return (
    <Box
      sx={{
        width: 48,
        height: 44,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* <svg viewBox="0 0 40 40" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 10C14 8 15.5 7 15.5 5" stroke="#C87D32" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 9C20 7 21.5 6 21.5 4" stroke="#C87D32" strokeWidth="2" strokeLinecap="round" />
          <path d="M26 10C26 8 27.5 7 27.5 5" stroke="#C87D32" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M10 21C10 15.5 14 13 20 13C26 13 30 15.5 30 21V30C30 32.2 28.2 34 26 34H14C11.8 34 10 32.2 10 30V21Z"
            fill="#D98E42"
            stroke="#6E3F16"
            strokeWidth="2"
          />
          <path
            d="M13.5 21.5C13.5 18 16.2 16.5 20 16.5C23.8 16.5 26.5 18 26.5 21.5V29.5C26.5 30.3 25.8 31 25 31H15C14.2 31 13.5 30.3 13.5 29.5V21.5Z"
            fill="#FBEBD3"
          />
          <circle cx="17" cy="23.5" r="1.2" fill="#6E3F16" />
          <circle cx="23" cy="23.5" r="1.2" fill="#6E3F16" />
          <path d="M18 26.5C19 27.5 21 27.5 22 26.5" stroke="#6E3F16" strokeWidth="1.5" strokeLinecap="round" />
        </svg> */}
        <Box
          component="img"
          src="/images/logo/small_logo.png"
          alt="빵하우스 로고"
          sx={{ height: 32, width: 'auto', display: 'block' }}
        />
      </Box>
    </Box>
  );
}

export default function Menu({ activeNav = 'home', onNavClick }) {
  const [expanded, setExpanded] = useState(false);

  const topNavItems = [
    {
      key: 'home',
      label: '홈',
      icon: activeNav === 'home' ? <HomeIcon /> : <HomeOutlinedIcon />,
      active: activeNav === 'home',
    },
    { key: 'shorts', label: '쇼츠', icon: <SmartDisplayOutlinedIcon />, active: false },
    { key: 'messages', label: '메시지', icon: <SendOutlinedIcon />, active: false },
    { key: 'search', label: '검색', icon: <SearchRoundedIcon />, active: false },
    {
      key: 'notifications',
      label: '알림',
      icon: (
        <Badge variant="dot" color="primary" sx={{ '& .MuiBadge-dot': { right: 2, top: 2 } }}>
          <NotificationsNoneRoundedIcon />
        </Badge>
      ),
      active: false,
    },
    {
      key: 'saved',
      label: '북마크',
      icon: activeNav === 'saved' ? <BookmarkIcon /> : <BookmarkBorderRoundedIcon />,
      active: activeNav === 'saved',
    },
    { key: 'profile', label: '프로필', icon: <PersonOutlineRoundedIcon />, active: false },
  ];

  const bottomNavItems = [
    { key: 'settings', label: '설정', icon: <SettingsOutlinedIcon /> },
    { key: 'logout', label: '로그아웃', icon: <LogoutRoundedIcon /> },
  ];

  const handleClick = (key) => {
    if (onNavClick) onNavClick(key);
  };

  const renderItem = (item) => (
    <ListItemButton
      key={item.key}
      onClick={() => handleClick(item.key)}
      sx={{
        p: 0,
        mx: '12px',
        my: '4px',
        height: 44,
        borderRadius: '8px',
        overflow: 'hidden',
        // bgcolor: item.active ? '#F6ECE0' : 'transparent',
        color: item.active ? '#2A2118' : '#7A6C5D',
        '&:hover': {
          bgcolor: '#F6ECE0',
          color: '#2A2118',
        },
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: 0,
          width: 48,
          height: 44,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'inherit',
          flexShrink: 0,
        }}
      >
        {item.icon}
      </ListItemIcon>
      <ListItemText
        primary={item.label}
        primaryTypographyProps={{
          fontSize: 14,
          fontWeight: item.active ? 700 : 500,
          noWrap: true,
        }}
        sx={{
          m: 0,
          opacity: expanded ? 1 : 0,
          transition: 'opacity 0.18s ease',
        }}
      />
    </ListItemButton>
  );

  return (
    <Box sx={{ width: 72, flexShrink: 0 }}>
      <Box
        component="nav"
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: '100dvh',
          width: expanded ? 220 : 72,
          bgcolor: '#FFFDFA',
          borderRight: '1px solid #EAE2D6',
          boxShadow: expanded ? '6px 0 24px rgba(42, 33, 24, 0.08)' : 'none',
          transition: 'width 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          py: 2,
          zIndex: 1200,
          overflow: 'hidden',
        }}
      >
        {/* 상단 로고 + 메인 메뉴 */}
        <Box>
          <Box
            onClick={() => handleClick('home')}
            sx={{
              display: 'flex',
              alignItems: 'center',
              mx: '12px',
              mb: 2,
              cursor: 'pointer',
              overflow: 'hidden',
            }}
          >
            <BreadLogoIcon />
            <Box
              sx={{
                ml: 0.5,
                opacity: expanded ? 1 : 0,
                transition: 'opacity 0.18s ease',
                whiteSpace: 'nowrap',
              }}
            >
              <Box
                component="img"
                src="/images/logo/txt_logo.png"
                alt="빵하우스"
                sx={{ height: 16, width: 'auto', display: 'block' }}
              />
            </Box>
          </Box>

          <List disablePadding>{topNavItems.map(renderItem)}</List>
        </Box>

        {/* 하단 설정 / 로그아웃 */}
        <Box>
          <Divider sx={{ mx: 2, mb: 1, borderColor: '#EAE2D6' }} />
          <List disablePadding>{bottomNavItems.map(renderItem)}</List>
        </Box>
      </Box>
    </Box>
  );
}