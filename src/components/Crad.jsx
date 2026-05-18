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
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField,
  Chip
} from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import InfoIcon from '@mui/icons-material/Info';
import AddIcon from '@mui/icons-material/Add';
import icn1 from "../assets/Rectangle 27.png"

const initialServices = [
  { id: 1, title: 'Вывод из запоя на дому', price: '4 500 руб', image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=500' },
  { id: 2, title: 'Стационар с питанием и лечением', price: '5 600 руб', image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=500' },
  { id: 3, title: 'Алкогольная кодировка «Аквилонг»', price: '2 000 руб', image: 'https://images.unsplash.com/photo-1543242594-c8bae8b9e728?q=80&w=500' },
  { id: 4, title: 'Плазмаферез (очистка крови)', price: '4 500 руб', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?q=80&w=500' },
];

export default function ServicesSection() {
  const [services, setServices] = useState(initialServices);
  const [open, setOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [currentService, setCurrentService] = useState({});
  const [isEdit, setIsEdit] = useState(false);

  const handleOpenAdd = () => {
    setCurrentService({});
    setIsEdit(false);
    setOpen(true);
  };

  const handleOpenEdit = (service) => {
    setCurrentService(service);
    setIsEdit(true);
    setOpen(true);
  };

  const handleOpenInfo = (service) => {
    setCurrentService(service);
    setInfoOpen(true);
  };

  const handleDelete = (id) => {
    setServices(services.filter(item => item.id !== id));
  };

  const handleSave = () => {
    if (isEdit) {
      setServices(services.map(item => item.id === currentService.id ? currentService : item));
    } else {
      setServices([...services, { ...currentService, id: Date.now() }]);
    }
    setOpen(false);
  };

  return (
    <Box sx={{ backgroundColor: '#ffffff', py: 8, px: 2, fontFamily: '"Montserrat", "Roboto", sans-serif' }}>
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenAdd}
          sx={{
            backgroundColor: '#4caf50',
            color: '#fff',
            textTransform: 'none',
            fontSize: '16px',
            fontWeight: 600,
            borderRadius: '50px',
            px: 4,
            py: 1.5,
            boxShadow: '0 4px 14px rgba(76, 175, 80, 0.3)',
            '&:hover': { backgroundColor: '#43a047' }
          }}
        >
          Добавить новый кард
        </Button>
      </Box>

      <Typography
        variant="h3"
        align="center"
        sx={{
          color: '#424242',
          fontWeight: 700,
          mb: 6,
          fontSize: { xs: '28px', md: '36px' }
        }}
      >
        Наши услуги
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', maxWidth: '1400px', mx: 'auto' }}>
        <IconButton
          sx={{
            width: 50,
            height: 50,
            border: '1px solid #f0f0f0',
            boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
            mr: 2,
            display: { xs: 'none', md: 'flex' },
            '&:hover': { backgroundColor: '#fafafa' }
          }}
        >
          <ArrowBackIosNewIcon sx={{ color: '#4caf50', fontSize: '18px', ml: '4px' }} />
        </IconButton>

        <Grid container spacing={3} justifyContent="center" sx={{ px: { xs: 0, md: 2 } }}>
          {services.map((service) => (
            <Grid item xs={12} sm={6} md={3} key={service.id} sx={{ display: 'flex' }}>
              <Card
                sx={{
                  position: 'relative',
                  boxShadow: '0px 10px 25px rgba(0, 0, 0, 0.05)',
                  border: '1px solid rgba(0,0,0,0.06)',
                  borderRadius: '24px',
                  overflow: 'visible',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 2,
                  width: '100%',
                  height: '100%'
                }}
              >
                <Box sx={{ position: 'relative', width: '100%', borderRadius: '20px', overflow: 'hidden' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={icn1}
                    alt={service.title}
                    sx={{ borderRadius: '20px' }}
                  />
                  <Chip
                    label={service.price}
                    sx={{
                      position: 'absolute',
                      top: 12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: '#e6ff00',
                      color: '#333',
                      fontWeight: 700,
                      fontSize: '14px',
                      height: '32px',
                      borderRadius: '16px',
                      px: 1,
                      '& .MuiChip-label': { px: 1.5 }
                    }}
                  />
                </Box>

                <CardContent sx={{ textAlign: 'center', pt: 3, pb: 2, px: 1, flexGrow: 1, width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 700,
                      color: '#212121',
                      fontSize: '16px',
                      lineHeight: 1.3,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {service.title}
                  </Typography>
                </CardContent>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: '#4caf50',
                    color: '#fff',
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '15px',
                    borderRadius: '16px',
                    py: 1.5,
                    boxShadow: 'none',
                    mb: 2,
                    mt: 'auto',
                    '&:hover': {
                      backgroundColor: '#43a047',
                      boxShadow: 'none'
                    }
                  }}
                >
                  Перейти в раздел
                </Button>

                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', width: '100%', mb: 1 }}>
                  <IconButton size="small" onClick={() => handleOpenInfo(service)} sx={{ color: '#0288d1' }}>
                    <InfoIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleOpenEdit(service)} sx={{ color: '#ed6c02' }}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={() => handleDelete(service.id)} sx={{ color: '#d32f2f' }}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <IconButton
          sx={{
            width: 50,
            height: 50,
            border: '1px solid #f0f0f0',
            boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
            ml: 2,
            display: { xs: 'none', md: 'flex' },
            '&:hover': { backgroundColor: '#fafafa' }
          }}
        >
          <ArrowForwardIosIcon sx={{ color: '#4caf50', fontSize: '18px', ml: '4px' }} />
        </IconButton>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 5 }}>
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#4caf50' }} />
        <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#e0e0e0' }} />
      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{isEdit ? 'Редактировать услугу' : 'Добавить услугу'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <TextField
              label="Название услуги"
              fullWidth
              value={currentService.title || ''}
              onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
            />
            <TextField
              label="Цена (например: 4 500 руб)"
              fullWidth
              value={currentService.price || ''}
              onChange={(e) => setCurrentService({ ...currentService, price: e.target.value })}
            />
            <TextField
              label="Ссылка на изображение"
              fullWidth
              value={currentService.image || ''}
              onChange={(e) => setCurrentService({ ...currentService, image: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setOpen(false)} sx={{ color: '#757575' }}>Отмена</Button>
          <Button onClick={handleSave} variant="contained" sx={{ backgroundColor: '#4caf50', '&:hover': { backgroundColor: '#43a047' } }}>
            Сохранить
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={infoOpen} onClose={() => setInfoOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Информация об услуге</DialogTitle>
        <DialogContent>
          <Box sx={{ textAlign: 'center', pt: 1 }}>
            <Box component="img" src={currentService.image} sx={{ width: '100%', borderRadius: '16px', mb: 2 }} />
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{currentService.title}</Typography>
            <Typography variant="body1" sx={{ color: '#4caf50', fontWeight: 700 }}>{currentService.price}</Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setInfoOpen(false)} variant="contained" sx={{ backgroundColor: '#4caf50', '&:hover': { backgroundColor: '#43a047' } }}>
            Закрыть
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}