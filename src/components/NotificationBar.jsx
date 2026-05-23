'use client';
import { useState } from 'react';
import {
  Box, Alert, AlertTitle, Collapse, IconButton, Typography, Stack,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { differenceInDays, parseISO } from 'date-fns';

export default function NotificationBar({ items }) {
  const [dismissed, setDismissed] = useState([]);

  const lowStock = items.filter(
    (i) => i.quantity <= i.minStock && !dismissed.includes(`low-${i.id}`)
  );

  const expiring = items.filter((i) => {
    if (!i.expiryDate || dismissed.includes(`exp-${i.id}`)) return false;
    const days = differenceInDays(parseISO(i.expiryDate), new Date());
    return days >= 0 && days <= 7;
  });

  const expired = items.filter((i) => {
    if (!i.expiryDate || dismissed.includes(`expd-${i.id}`)) return false;
    return differenceInDays(parseISO(i.expiryDate), new Date()) < 0;
  });

  if (!lowStock.length && !expiring.length && !expired.length) return null;

  const dismiss = (key) => setDismissed((d) => [...d, key]);

  return (
    <Stack spacing={1} sx={{ mb: 3 }}>
      {expired.map((item) => (
        <Alert
          key={item.id}
          severity="error"
          action={
            <IconButton size="small" onClick={() => dismiss(`expd-${item.id}`)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          }
        >
          <AlertTitle>Expired</AlertTitle>
          <strong>{item.name}</strong> has expired. Please remove or replace it.
        </Alert>
      ))}
      {expiring.map((item) => {
        const days = differenceInDays(parseISO(item.expiryDate), new Date());
        return (
          <Alert
            key={item.id}
            severity="warning"
            action={
              <IconButton size="small" onClick={() => dismiss(`exp-${item.id}`)}>
                <CloseIcon fontSize="small" />
              </IconButton>
            }
          >
            <AlertTitle>Expiring Soon</AlertTitle>
            <strong>{item.name}</strong> expires in{' '}
            {days === 0 ? 'today' : `${days} day${days !== 1 ? 's' : ''}`}.
          </Alert>
        );
      })}
      {lowStock.map((item) => (
        <Alert
          key={item.id}
          severity="warning"
          action={
            <IconButton size="small" onClick={() => dismiss(`low-${item.id}`)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          }
        >
          <AlertTitle>Low Stock</AlertTitle>
          <strong>{item.name}</strong> is running low ({item.quantity} {item.unit} remaining,
          minimum is {item.minStock} {item.unit}).
        </Alert>
      ))}
    </Stack>
  );
}
