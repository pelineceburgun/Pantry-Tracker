'use client';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import InventoryIcon from '@mui/icons-material/Inventory';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import EventBusyIcon from '@mui/icons-material/EventBusy';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { differenceInDays, parseISO } from 'date-fns';

export default function StatsCards({ items }) {
  const total = items.length;
  const lowStock = items.filter((i) => i.quantity <= i.minStock).length;
  const expiringSoon = items.filter((i) => {
    if (!i.expiryDate) return false;
    return differenceInDays(parseISO(i.expiryDate), new Date()) <= 7;
  }).length;
  const healthy = total - lowStock - expiringSoon;

  const stats = [
    { label: 'Total Items', value: total, icon: <InventoryIcon />, color: '#1976d2' },
    { label: 'Healthy Stock', value: Math.max(0, healthy), icon: <CheckCircleOutlineIcon />, color: '#2e7d32' },
    { label: 'Low Stock', value: lowStock, icon: <WarningAmberIcon />, color: '#ed6c02' },
    { label: 'Expiring Soon', value: expiringSoon, icon: <EventBusyIcon />, color: '#d32f2f' },
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      {stats.map((s) => (
        <Grid item xs={6} sm={3} key={s.label}>
          <Card elevation={2}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Box sx={{ color: s.color }}>{s.icon}</Box>
                <Typography variant="body2" color="text.secondary">
                  {s.label}
                </Typography>
              </Box>
              <Typography variant="h4" fontWeight="bold" sx={{ color: s.color }}>
                {s.value}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
