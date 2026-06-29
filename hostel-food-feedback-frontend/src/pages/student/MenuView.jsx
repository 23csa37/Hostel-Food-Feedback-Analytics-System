import React, { useEffect } from 'react';
import { Box, Grid, Typography, Card, CardContent, Chip, Alert, Skeleton } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodayMenu } from '../../redux/menu/menuSlice';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import BreakfastDiningIcon from '@mui/icons-material/BreakfastDining';
import LunchDiningIcon from '@mui/icons-material/LunchDining';
import DinnerDiningIcon from '@mui/icons-material/DinnerDining';
import CoffeeIcon from '@mui/icons-material/Coffee';

const MEAL_META = {
  BREAKFAST: { label: 'Breakfast', color: '#f59e0b', bg: '#fef3c7', icon: <BreakfastDiningIcon /> },
  LUNCH: { label: 'Lunch', color: '#10b981', bg: '#d1fae5', icon: <LunchDiningIcon /> },
  SNACKS: { label: 'Snacks', color: '#8b5cf6', bg: '#ede9fe', icon: <CoffeeIcon /> },
  DINNER: { label: 'Dinner', color: '#3b82f6', bg: '#dbeafe', icon: <DinnerDiningIcon /> },
};

const MenuView = () => {
  const dispatch = useDispatch();
  const { todayMenus, loading } = useSelector((s) => s.menu);

  useEffect(() => { dispatch(fetchTodayMenu()); }, [dispatch]);

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <RestaurantMenuIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Today's Menu</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </Typography>
      </Box>

      {loading ? (
        <Grid container spacing={3}>
          {[1, 2, 3, 4].map((i) => (
            <Grid item xs={12} sm={6} key={i}>
              <Skeleton variant="rectangular" height={180} sx={{ borderRadius: 3 }} />
            </Grid>
          ))}
        </Grid>
      ) : todayMenus.length === 0 ? (
        <Alert severity="info" sx={{ borderRadius: 3 }}>No menu has been added for today yet. Please check back later.</Alert>
      ) : (
        <Grid container spacing={3}>
          {todayMenus.map((menu) => {
            const meta = MEAL_META[menu.mealType] || {};
            return (
              <Grid item xs={12} sm={6} key={menu.id}>
                <Card sx={{
                  height: '100%',
                  border: `2px solid ${meta.color}40`,
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                      <Box sx={{
                        width: 44, height: 44, borderRadius: 2,
                        bgcolor: meta.bg, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        color: meta.color,
                      }}>
                        {meta.icon}
                      </Box>
                      <Box>
                        <Chip label={meta.label} size="small" sx={{ bgcolor: meta.bg, color: meta.color, fontWeight: 700 }} />
                      </Box>
                    </Box>
                    <Typography variant="body1" color="text.primary" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                      {menu.foodItems}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
};

export default MenuView;
