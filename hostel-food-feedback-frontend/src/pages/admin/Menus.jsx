import React, { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Button, IconButton, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Dialog, DialogTitle, DialogContent, DialogActions, Grid, TextField,
  FormControl, InputLabel, Select, MenuItem, FormHelperText, Chip,
  Skeleton, Alert, CircularProgress,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { fetchAllMenus, createMenu, updateMenu, deleteMenu, clearMenuState } from '../../redux/menu/menuSlice';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { toast } from 'react-toastify';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const schema = yup.object({
  menuDate: yup.string().required('Date is required'),
  mealType: yup.string().required('Meal type is required'),
  foodItems: yup.string().required('Food items are required').max(1000),
});

const MEAL_COLORS = { BREAKFAST: '#f59e0b', LUNCH: '#10b981', SNACKS: '#8b5cf6', DINNER: '#3b82f6' };

const Menus = () => {
  const dispatch = useDispatch();
  const { items, loading, error, success } = useSelector((s) => s.menu);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const isEdit = !!editItem;

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { menuDate: '', mealType: '', foodItems: '' },
  });

  useEffect(() => { dispatch(fetchAllMenus()); }, [dispatch]);

  useEffect(() => {
    if (success) {
      toast.success(isEdit ? 'Menu updated!' : 'Menu created!');
      setFormOpen(false); reset(); setEditItem(null);
      dispatch(clearMenuState());
    }
  }, [success, isEdit, dispatch, reset]);

  const handleOpenCreate = () => { setEditItem(null); reset(); setFormOpen(true); };
  const handleOpenEdit = (menu) => { setEditItem(menu); reset({ ...menu, menuDate: menu.menuDate?.slice(0, 10) || '' }); setFormOpen(true); };
  const onSubmit = (data) => {
    if (isEdit) dispatch(updateMenu({ id: editItem.id, data }));
    else dispatch(createMenu(data));
  };

  return (
    <Box className="fade-in">
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
            <MenuBookIcon color="primary" sx={{ fontSize: 28 }} />
            <Typography variant="h4" fontWeight={700}>Menus</Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">{items.length} menus configured</Typography>
        </Box>
        <Button id="menu-add-btn" variant="contained" startIcon={<AddIcon />} onClick={handleOpenCreate} sx={{ borderRadius: 2 }}>
          Add Menu
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

      <Card>
        <CardContent sx={{ p: 0 }}>
          {loading ? <Box sx={{ p: 3 }}>{[1,2,3].map(i => <Skeleton key={i} height={56} sx={{ mb: 0.5 }} />)}</Box>
            : items.length === 0
            ? <Alert severity="info" sx={{ m: 3, borderRadius: 2 }}>No menus found. Create the first menu.</Alert>
            : (
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ '& th': { fontWeight: 700, bgcolor: 'background.default' } }}>
                      <TableCell>#</TableCell>
                      <TableCell>Date</TableCell>
                      <TableCell>Meal Type</TableCell>
                      <TableCell>Food Items</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {items.map((m, i) => (
                      <TableRow key={m.id} hover>
                        <TableCell>{i + 1}</TableCell>
                        <TableCell><Typography variant="body2" fontWeight={500}>{m.menuDate}</Typography></TableCell>
                        <TableCell>
                          <Chip label={m.mealType} size="small"
                            sx={{ bgcolor: `${MEAL_COLORS[m.mealType]}20`, color: MEAL_COLORS[m.mealType], fontWeight: 600 }} />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {m.foodItems}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Tooltip title="Edit">
                            <IconButton id={`menu-edit-${m.id}`} size="small" color="primary" onClick={() => handleOpenEdit(m)}>
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton id={`menu-delete-${m.id}`} size="small" color="error" onClick={() => setDeleteId(m.id)}>
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
        </CardContent>
      </Card>

      <Dialog open={formOpen} onClose={() => { setFormOpen(false); reset(); }} maxWidth="sm" fullWidth>
        <DialogTitle fontWeight={700}>{isEdit ? 'Edit Menu' : 'Add Menu'}</DialogTitle>
        <DialogContent dividers>
          <Box component="form" id="menu-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Grid container spacing={2} sx={{ mt: 0 }}>
              <Grid item xs={12} sm={6}>
                <Controller name="menuDate" control={control} render={({ field }) => (
                  <TextField {...field} label="Menu Date" type="date" fullWidth size="small" InputLabelProps={{ shrink: true }}
                    error={!!errors.menuDate} helperText={errors.menuDate?.message}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Controller name="mealType" control={control} render={({ field }) => (
                  <FormControl fullWidth size="small" error={!!errors.mealType}>
                    <InputLabel>Meal Type</InputLabel>
                    <Select {...field} label="Meal Type" sx={{ borderRadius: 2 }}>
                      {['BREAKFAST', 'LUNCH', 'SNACKS', 'DINNER'].map((t) => (
                        <MenuItem key={t} value={t}>{t}</MenuItem>
                      ))}
                    </Select>
                    {errors.mealType && <FormHelperText>{errors.mealType.message}</FormHelperText>}
                  </FormControl>
                )} />
              </Grid>
              <Grid item xs={12}>
                <Controller name="foodItems" control={control} render={({ field }) => (
                  <TextField {...field} label="Food Items" multiline rows={4} fullWidth size="small"
                    placeholder="e.g. Idli, Sambar, Chutney, Coffee"
                    error={!!errors.foodItems} helperText={errors.foodItems?.message}
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }} />
                )} />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
          <Button onClick={() => { setFormOpen(false); reset(); }} variant="outlined">Cancel</Button>
          <Button id="menu-form-submit" form="menu-form" type="submit" variant="contained" disabled={loading}>
            {loading ? <CircularProgress size={20} color="inherit" /> : (isEdit ? 'Update' : 'Create')}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Menu"
        message="Are you sure you want to delete this menu?"
        severity="error"
        confirmText="Delete"
        onConfirm={() => { dispatch(deleteMenu(deleteId)).then(() => { toast.success('Menu deleted!'); dispatch(clearMenuState()); }); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
};

export default Menus;
