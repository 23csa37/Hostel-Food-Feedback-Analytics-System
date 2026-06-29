import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box, Typography, Card, CardContent, Grid, TextField, Button,
  MenuItem, Select, InputLabel, FormControl, FormHelperText,
  Rating, Alert, CircularProgress, Divider,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { submitFeedback, clearFeedbackState } from '../../redux/feedback/feedbackSlice';
import { fetchAllMenusForStudent } from '../../redux/menu/menuSlice';
import { toast } from 'react-toastify';
import RateReviewIcon from '@mui/icons-material/RateReview';
import StarIcon from '@mui/icons-material/Star';

const schema = yup.object({
  menuId: yup.number().required('Please select a menu'),
  mealType: yup.string().required('Please select a meal type'),
  tasteRating: yup.number().min(1, 'Rating required').max(5).required('Taste rating required'),
  hygieneRating: yup.number().min(1, 'Rating required').max(5).required('Hygiene rating required'),
  quantityRating: yup.number().min(1, 'Rating required').max(5).required('Quantity rating required'),
  overallRating: yup.number().min(1, 'Rating required').max(5).required('Overall rating required'),
  comments: yup.string().max(500, 'Max 500 characters'),
});

const RATINGS = [
  { name: 'tasteRating', label: 'Taste Rating' },
  { name: 'hygieneRating', label: 'Hygiene Rating' },
  { name: 'quantityRating', label: 'Quantity Rating' },
  { name: 'overallRating', label: 'Overall Rating' },
];

const SubmitFeedback = () => {
  const dispatch = useDispatch();
  const { loading, error, success } = useSelector((s) => s.feedback);
  const { items: menus } = useSelector((s) => s.menu);

  const { control, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { menuId: '', mealType: '', tasteRating: 0, hygieneRating: 0, quantityRating: 0, overallRating: 0, comments: '' },
  });

  const selectedMenuId = watch('menuId');

  // Auto-populate Meal Type when a Menu is selected
  useEffect(() => {
    if (selectedMenuId) {
      const selectedMenu = menus.find((m) => m.id === Number(selectedMenuId));
      if (selectedMenu) {
        setValue('mealType', selectedMenu.mealType);
      }
    }
  }, [selectedMenuId, menus, setValue]);

  useEffect(() => { dispatch(fetchAllMenusForStudent()); }, [dispatch]);

  useEffect(() => {
    if (success) {
      toast.success('Feedback submitted successfully!');
      reset();
      dispatch(clearFeedbackState());
    }
  }, [success, reset, dispatch]);

  useEffect(() => () => dispatch(clearFeedbackState()), [dispatch]);

  const onSubmit = (data) => {
    dispatch(submitFeedback({ ...data, menuId: Number(data.menuId) }));
  };

  return (
    <Box className="fade-in">
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
          <RateReviewIcon color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h4" fontWeight={700}>Submit Feedback</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">Rate your meal experience</Typography>
      </Box>

      <Card sx={{ maxWidth: 720 }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={3}>
              {/* Menu Selection */}
              <Grid item xs={12} sm={6}>
                <Controller name="menuId" control={control} render={({ field }) => (
                  <FormControl fullWidth error={!!errors.menuId}>
                    <InputLabel id="feedback-menu-label">Select Menu</InputLabel>
                    <Select {...field} labelId="feedback-menu-label" id="feedback-menu-select" label="Select Menu" sx={{ borderRadius: 2 }}>
                      {menus.map((m) => (
                        <MenuItem key={m.id} value={m.id}>{m.mealType} - {m.menuDate}</MenuItem>
                      ))}
                    </Select>
                    {errors.menuId && <FormHelperText>{errors.menuId.message}</FormHelperText>}
                  </FormControl>
                )} />
              </Grid>

              {/* Meal Type */}
              <Grid item xs={12} sm={6}>
                <Controller name="mealType" control={control} render={({ field }) => (
                  <FormControl fullWidth error={!!errors.mealType}>
                    <InputLabel id="feedback-mealtype-label">Meal Type</InputLabel>
                    <Select {...field} labelId="feedback-mealtype-label" id="feedback-mealtype-select" label="Meal Type" sx={{ borderRadius: 2 }}>
                      {['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER'].map((t) => (
                        <MenuItem key={t} value={t}>{t}</MenuItem>
                      ))}
                    </Select>
                    {errors.mealType && <FormHelperText>{errors.mealType.message}</FormHelperText>}
                  </FormControl>
                )} />
              </Grid>

              <Grid item xs={12}><Divider><Typography variant="caption" color="text.secondary">Ratings (1-5 Stars)</Typography></Divider></Grid>

              {/* Star Ratings */}
              {RATINGS.map((r) => (
                <Grid item xs={12} sm={6} key={r.name}>
                  <Controller name={r.name} control={control} render={({ field }) => (
                    <Box>
                      <Typography variant="body2" fontWeight={500} mb={0.5}>{r.label}</Typography>
                      <Rating
                        id={`feedback-${r.name}`}
                        value={Number(field.value)}
                        onChange={(_, val) => field.onChange(val)}
                        icon={<StarIcon fontSize="inherit" />}
                        emptyIcon={<StarIcon fontSize="inherit" />}
                        size="large"
                        sx={{ color: '#f59e0b' }}
                      />
                      {errors[r.name] && (
                        <Typography variant="caption" color="error">{errors[r.name]?.message}</Typography>
                      )}
                    </Box>
                  )} />
                </Grid>
              ))}

              {/* Comments */}
              <Grid item xs={12}>
                <Controller name="comments" control={control} render={({ field }) => (
                  <TextField
                    {...field}
                    id="feedback-comments"
                    label="Comments (Optional)"
                    multiline
                    rows={3}
                    fullWidth
                    error={!!errors.comments}
                    helperText={errors.comments?.message}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                  />
                )} />
              </Grid>

              <Grid item xs={12}>
                <Button id="feedback-submit-btn" type="submit" variant="contained" size="large"
                  disabled={loading} sx={{ py: 1.5, px: 4, borderRadius: 2, fontWeight: 700 }}>
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Feedback'}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SubmitFeedback;
