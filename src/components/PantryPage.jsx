'use client';
import { useState, useEffect, useCallback } from 'react';
import {
  Container, Box, AppBar, Toolbar, Typography, Button,
  Card, CardContent, Snackbar, Alert, CircularProgress,
  Fab, Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import KitchenIcon from '@mui/icons-material/Kitchen';
import {
  subscribeToPantryItems,
  addPantryItem,
  updatePantryItem,
  deletePantryItem,
} from '../services/pantryService';
import StatsCards from './StatsCards';
import PantryTable from './PantryTable';
import AddEditItemDialog from './AddEditItemDialog';
import DeleteConfirmDialog from './DeleteConfirmDialog';
import NotificationBar from './NotificationBar';

export default function PantryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const unsubscribe = subscribeToPantryItems((data) => {
      setItems(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const showToast = (message, severity = 'success') =>
    setToast({ open: true, message, severity });

  const handleOpenAdd = () => {
    setEditItem(null);
    setDialogOpen(true);
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setDialogOpen(true);
  };

  const handleSave = async (data) => {
    try {
      if (editItem) {
        await updatePantryItem(editItem.id, data);
        showToast(`"${data.name}" updated successfully`);
      } else {
        await addPantryItem(data);
        showToast(`"${data.name}" added to pantry`);
      }
      setDialogOpen(false);
    } catch (err) {
      showToast('Failed to save item. Please try again.', 'error');
    }
  };

  const handleDeleteRequest = (id) => {
    const item = items.find((i) => i.id === id);
    setDeleteTarget(item);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deletePantryItem(deleteTarget.id);
      showToast(`"${deleteTarget.name}" removed from pantry`);
    } catch {
      showToast('Failed to delete item.', 'error');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'white', borderBottom: '1px solid #e0e0e0' }}>
        <Toolbar>
          <KitchenIcon sx={{ color: 'primary.main', mr: 1.5 }} />
          <Typography variant="h6" fontWeight="bold" color="primary" sx={{ flexGrow: 1 }}>
            Pantry Tracker
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenAdd}
            sx={{ display: { xs: 'none', sm: 'flex' } }}
          >
            Add Item
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
            <CircularProgress size={48} />
          </Box>
        ) : (
          <>
            <NotificationBar items={items} />
            <StatsCards items={items} />
            <Card>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Inventory ({items.length} items)
                </Typography>
                <PantryTable items={items} onEdit={handleEdit} onDelete={handleDeleteRequest} />
              </CardContent>
            </Card>
          </>
        )}
      </Container>

      <Tooltip title="Add Item">
        <Fab
          color="primary"
          onClick={handleOpenAdd}
          sx={{ position: 'fixed', bottom: 24, right: 24, display: { xs: 'flex', sm: 'none' } }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      <AddEditItemDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        item={editItem}
      />

      <DeleteConfirmDialog
        open={!!deleteTarget}
        itemName={deleteTarget?.name}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteTarget(null)}
      />

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={toast.severity} variant="filled" onClose={() => setToast((t) => ({ ...t, open: false }))}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
