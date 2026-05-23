'use client';
import { useState } from 'react';
import {
  Box, Chip, IconButton, Tooltip, TextField, InputAdornment,
  MenuItem, Select, FormControl, InputLabel, Stack,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import { differenceInDays, parseISO, format } from 'date-fns';

function getItemFlags(item) {
  const flags = [];
  if (item.quantity <= item.minStock) flags.push('lowStock');
  if (item.expiryDate) {
    const days = differenceInDays(parseISO(item.expiryDate), new Date());
    if (days <= 7) flags.push('expiring');
  }
  return flags;
}

export default function PantryTable({ items, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterFlag, setFilterFlag] = useState('All');

  const categories = ['All', ...new Set(items.map((i) => i.category).filter(Boolean))];

  const filtered = items.filter((item) => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = filterCategory === 'All' || item.category === filterCategory;
    const flags = getItemFlags(item);
    const matchFlag =
      filterFlag === 'All' ||
      (filterFlag === 'lowStock' && flags.includes('lowStock')) ||
      (filterFlag === 'expiring' && flags.includes('expiring'));
    return matchSearch && matchCategory && matchFlag;
  });

  const columns = [
    {
      field: 'name', headerName: 'Item', flex: 1.5, minWidth: 140,
      renderCell: ({ row }) => {
        const flags = getItemFlags(row);
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {row.name}
            {flags.includes('lowStock') && (
              <Tooltip title="Low stock"><WarningAmberIcon sx={{ fontSize: 16, color: 'warning.main' }} /></Tooltip>
            )}
            {flags.includes('expiring') && (
              <Tooltip title="Expiring soon"><EventBusyIcon sx={{ fontSize: 16, color: 'error.main' }} /></Tooltip>
            )}
          </Box>
        );
      },
    },
    {
      field: 'category', headerName: 'Category', width: 120,
      renderCell: ({ value }) => (
        <Chip label={value} size="small" variant="outlined" />
      ),
    },
    {
      field: 'quantity', headerName: 'Qty', width: 90,
      renderCell: ({ row }) => (
        <Box sx={{ color: row.quantity <= row.minStock ? 'warning.main' : 'inherit', fontWeight: 600 }}>
          {row.quantity} {row.unit}
        </Box>
      ),
    },
    { field: 'minStock', headerName: 'Min Stock', width: 100,
      renderCell: ({ row }) => `${row.minStock} ${row.unit}` },
    {
      field: 'expiryDate', headerName: 'Expiry', width: 130,
      renderCell: ({ value }) => {
        if (!value) return <Box sx={{ color: 'text.disabled' }}>—</Box>;
        const days = differenceInDays(parseISO(value), new Date());
        const label = format(parseISO(value), 'MMM d, yyyy');
        const color = days <= 3 ? 'error' : days <= 7 ? 'warning' : 'default';
        return <Chip label={label} size="small" color={color} />;
      },
    },
    { field: 'notes', headerName: 'Notes', flex: 1, minWidth: 100,
      renderCell: ({ value }) => <Box sx={{ color: 'text.secondary', fontSize: 13 }}>{value || '—'}</Box> },
    {
      field: 'actions', headerName: '', width: 90, sortable: false, filterable: false,
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => onEdit(row)}><EditIcon fontSize="small" /></IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => onDelete(row.id)}><DeleteIcon fontSize="small" /></IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          size="small"
          placeholder="Search items…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }}
          sx={{ flex: 1 }}
        />
        <FormControl size="small" sx={{ minWidth: 130 }}>
          <InputLabel>Category</InputLabel>
          <Select value={filterCategory} label="Category" onChange={(e) => setFilterCategory(e.target.value)}>
            {categories.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 130 }}>
          <InputLabel>Filter</InputLabel>
          <Select value={filterFlag} label="Filter" onChange={(e) => setFilterFlag(e.target.value)}>
            <MenuItem value="All">All Items</MenuItem>
            <MenuItem value="lowStock">Low Stock</MenuItem>
            <MenuItem value="expiring">Expiring Soon</MenuItem>
          </Select>
        </FormControl>
      </Stack>
      <DataGrid
        rows={filtered}
        columns={columns}
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        disableRowSelectionOnClick
        autoHeight
        sx={{
          '& .MuiDataGrid-cell': { alignItems: 'center' },
          border: 'none',
        }}
      />
    </Box>
  );
}
