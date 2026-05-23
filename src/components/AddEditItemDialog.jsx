'use client';
import { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Grid, MenuItem, InputAdornment,
} from '@mui/material';

const CATEGORIES = ['Dairy', 'Meat', 'Vegetables', 'Fruits', 'Grains', 'Beverages', 'Snacks', 'Condiments', 'Frozen', 'Other'];
const UNITS = ['pcs', 'kg', 'g', 'L', 'mL', 'box', 'can', 'bag', 'bottle', 'pack'];

const EMPTY = {
  name: '',
  category: 'Other',
  quantity: '',
  unit: 'pcs',
  minStock: '',
  expiryDate: '',
  notes: '',
};

export default function AddEditItemDialog({ open, onClose, onSave, item }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(item ? { ...EMPTY, ...item } : EMPTY);
    setErrors({});
  }, [item, open]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (form.quantity === '' || isNaN(Number(form.quantity)) || Number(form.quantity) < 0)
      errs.quantity = 'Valid quantity required';
    if (form.minStock === '' || isNaN(Number(form.minStock)) || Number(form.minStock) < 0)
      errs.minStock = 'Valid minimum stock required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onSave({
      name: form.name.trim(),
      category: form.category,
      quantity: Number(form.quantity),
      unit: form.unit,
      minStock: Number(form.minStock),
      expiryDate: form.expiryDate || null,
      notes: form.notes.trim(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{item ? 'Edit Item' : 'Add Pantry Item'}</DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2} sx={{ pt: 1 }}>
          <Grid item xs={12} sm={8}>
            <TextField
              label="Item Name"
              fullWidth
              value={form.name}
              onChange={set('name')}
              error={!!errors.name}
              helperText={errors.name}
              autoFocus
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              select
              label="Category"
              fullWidth
              value={form.category}
              onChange={set('category')}
            >
              {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={6} sm={4}>
            <TextField
              label="Quantity"
              type="number"
              fullWidth
              value={form.quantity}
              onChange={set('quantity')}
              error={!!errors.quantity}
              helperText={errors.quantity}
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid item xs={6} sm={4}>
            <TextField
              select
              label="Unit"
              fullWidth
              value={form.unit}
              onChange={set('unit')}
            >
              {UNITS.map((u) => <MenuItem key={u} value={u}>{u}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={6} sm={4}>
            <TextField
              label="Min Stock Alert"
              type="number"
              fullWidth
              value={form.minStock}
              onChange={set('minStock')}
              error={!!errors.minStock}
              helperText={errors.minStock || 'Alert threshold'}
              inputProps={{ min: 0 }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Expiry Date"
              type="date"
              fullWidth
              value={form.expiryDate || ''}
              onChange={set('expiryDate')}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Notes"
              fullWidth
              multiline
              rows={2}
              value={form.notes}
              onChange={set('notes')}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          {item ? 'Update' : 'Add Item'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
