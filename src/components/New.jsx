import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  IconButton,
  TextField,
  InputAdornment
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import icn1 from "../assets/Rectangle 28 (1).png"
export default function MedicalSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    illness: ''
  });

  const [articles] = useState([
    {
      id: 1,
      title: 'Алкоголизм',
      image: 'https://images.unsplash.com/photo-1543242594-c8bae8b9e728?q=80&w=500',
      date: 'Август 24, 2021',
      description: 'методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение'
    },
    {
      id: 2,
      title: 'Наркотическая зависимость',
      image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=500',
      date: 'Август 24, 2021',
      description: 'методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение'
    },
    {
      id: 3,
      title: 'Созависимость',
      image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=500',
      date: 'Август 24, 2021',
      description: 'методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение',
      isActive: true
    }
  ]);

  return (
    <Box sx={{ backgroundColor: '#ffffff', minHeight: '100vh', py: 10, px: 2, fontFamily: '"Montserrat", "Roboto", sans-serif', overflow: 'hidden', position: 'relative' }}>
      
      <Box sx={{ position: 'absolute', top: '15%', left: '3%', width: 14, height: 14, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', top: '22%', left: '7%', width: 10, height: 10, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', bottom: '15%', left: '6%', width: 12, height: 12, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', top: '18%', right: '10%', width: 12, height: 12, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', bottom: '25%', right: '3%', width: 14, height: 14, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />
      <Box sx={{ position: 'absolute', bottom: '30%', right: '9%', width: 10, height: 10, borderRadius: '50%', border: '2px solid #a8e6cf', opacity: 0.6 }} />

      <Box sx={{ maxWidth: '1000px', mx: 'auto', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'stretch', mb: 12, position: 'relative', zIndex: 2 }}>
        <Box 
          sx={{ 
            flex: 1, 
            backgroundImage: 'url("https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600")', 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            borderRadius: '24px', 
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)', 
            transform: { md: 'translateY(-30px)' }, 
            zIndex: 3, 
            minHeight: { xs: '350px', md: 'auto' }, 
            
          }} 
          
        />
        <Box 
          sx={{ 
            flex: 1.1, 
            backgroundColor: '#4caf50', 
            borderRadius: '0 24px 24px 24px', 
            p: { xs: 4, md: 6 }, 
            ml: { md: '-40px' }, 
            pt: { xs: 6, md: 6 }, 
            pl: { md: '80px' }, 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center' 
          }}
        >
          <Typography variant="h4" sx={{ color: '#ffffff', fontWeight: 700, mb: 1, fontSize: '32px' }}>
            Кому нужна помощь?
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 4, fontSize: '13px' }}>
            Мы будем рады помочь Вам!
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              placeholder="Ваше имя"
              fullWidth
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <PersonIcon sx={{ color: '#ffffff', fontSize: '18px' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#ffffff',
                  borderRadius: '25px',
                  height: '45px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  '&:hover fieldset': { borderColor: '#ffffff' },
                  '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                },
                '& .MuiOutlinedInput-input::placeholder': { color: 'rgba(255,255,255,0.7)', opacity: 1, fontSize: '14px' }
              }}
            />

            <TextField
              placeholder="Номер телефона"
              fullWidth
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <PhoneIcon sx={{ color: '#ffffff', fontSize: '18px' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#ffffff',
                  borderRadius: '25px',
                  height: '45px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  '&:hover fieldset': { borderColor: '#ffffff' },
                  '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                },
                '& .MuiOutlinedInput-input::placeholder': { color: 'rgba(255,255,255,0.7)', opacity: 1, fontSize: '14px' }
              }}
            />

            <TextField
              placeholder="Город"
              fullWidth
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <LocationOnIcon sx={{ color: '#ffffff', fontSize: '18px' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#ffffff',
                  borderRadius: '25px',
                  height: '45px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  '&:hover fieldset': { borderColor: '#ffffff' },
                  '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                },
                '& .MuiOutlinedInput-input::placeholder': { color: 'rgba(255,255,255,0.7)', opacity: 1, fontSize: '14px' }
              }}
            />

            <TextField
              placeholder="От чего лечить?"
              fullWidth
              multiline
              rows={3}
              value={formData.illness}
              onChange={(e) => setFormData({ ...formData, illness: e.target.value })}
              sx={{
                '& .MuiOutlinedInput-root': {
                  color: '#ffffff',
                  borderRadius: '18px',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.5)' },
                  '&:hover fieldset': { borderColor: '#ffffff' },
                  '&.Mui-focused fieldset': { borderColor: '#ffffff' },
                },
                '& .MuiOutlinedInput-input::placeholder': { color: 'rgba(255,255,255,0.7)', opacity: 1, fontSize: '14px' }
              }}
            />

            <Button
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: '#ffffff',
                color: '#4caf50',
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '15px',
                borderRadius: '25px',
                height: '48px',
                mt: 1,
                boxShadow: 'none',
                '&:hover': {
                  backgroundColor: '#f5f5f5',
                  boxShadow: 'none'
                }
              }}
            >
              Отправить
            </Button>
          </Box>
        </Box>
      </Box>

      <Typography
        variant="h3"
        align="center"
        sx={{
          color: '#333333',
          fontWeight: 700,
          mb: 6,
          fontSize: '36px',
          position: 'relative',
          zIndex: 2
        }}
      >
        Наши статьи
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', maxWidth: '1200px', mx: 'auto', position: 'relative', zIndex: 2 }}>
        <IconButton
          sx={{
            width: 44,
            height: 44,
            backgroundColor: '#ffffff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
            mr: 2,
            zIndex: 3,
            '&:hover': { backgroundColor: '#f5f5f5' }
          }}
        >
          <ChevronLeftIcon sx={{ color: '#4caf50' }} />
        </IconButton>

        <Grid container spacing={4} justifyContent="center" sx={{ maxWidth: '1050px' }}>
          {articles.map((article) => (
            <Grid item xs={12} sm={6} md={4} key={article.id} sx={{ display: 'flex' }}>
              <Card
                sx={{
                  position: 'relative',
                  boxShadow: article.isActive ? '0px 20px 40px rgba(0, 0, 0, 0.08)' : 'none',
                  border: 'none',
                  borderRadius: '24px',
                  overflow: 'visible',
                  backgroundColor: article.isActive ? '#ffffff' : 'transparent',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  p: article.isActive ? 2.5 : 0,
                  width: '100%',
                  height: '100%',
                  transition: 'all 0.3s ease'
                }}
              >
                <Box sx={{ position: 'relative', width: '100%', pt: '60%', borderRadius: '20px', overflow: 'hidden', boxShadow: article.isActive ? 'none' : '0px 10px 25px rgba(0,0,0,0.05)' }}>
                  <CardMedia
                    component="img"
                    image={article.image}
                    alt={article.title}
                    sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: '#5cb85c',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      height: '28px',
                      borderRadius: '14px',
                      px: 2,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <CalendarTodayIcon sx={{ fontSize: '12px' }} />
                    <Typography sx={{ fontSize: '11px', fontWeight: 600 }}>{article.date}</Typography>
                  </Box>
                </Box>

                <CardContent sx={{ pt: 3, pb: 1, px: 1, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      color: '#333333',
                      fontSize: '17px',
                      lineHeight: 1.3,
                      mb: 1.5
                    }}
                  >
                    {article.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#999999',
                      fontSize: '12px',
                      lineHeight: 1.5,
                      display: '-webkit-box',
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {article.description}
                  </Typography>
                </CardContent>

                <Box sx={{ px: 1, pb: 1, mt: 'auto' }}>
                  <Typography
                    component="span"
                    sx={{
                      color: '#4caf50',
                      fontWeight: 700,
                      fontSize: '13px',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      '&:hover': { color: '#43a047' }
                    }}
                  >
                    Подробнее
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <IconButton
          sx={{
            width: 44,
            height: 44,
            backgroundColor: '#ffffff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
            ml: 2,
            zIndex: 3,
            '&:hover': { backgroundColor: '#f5f5f5' }
          }}
        >
          <ChevronRightIcon sx={{ color: '#4caf50' }} />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.2, mt: 6, position: 'relative', zIndex: 2 }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#4caf50' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
      </Box>

      <svg 
        style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 'auto', minHeight: '150px', zIndex: 1, pointerEvents: 'none' }} 
        viewBox="0 0 1440 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0,120 C300,40 600,220 900,140 C1200,60 1350,130 1440,110 L1440,200 L0,200 Z" fill="#fdfdfd"/>
        <path d="M0,90 C250,150 500,60 800,130 C1100,200 1300,100 1440,140" stroke="#a8e6cf" strokeWidth="1.5" fill="none" opacity="0.4" />
        <path d="M0,140 C350,70 700,170 1050,100 C1250,60 1380,120 1440,150" stroke="#a8e6cf" strokeWidth="1" fill="none" opacity="0.3" />
      </svg>
    </Box>
  );
}