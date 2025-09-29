import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, 
  Typography, CircularProgress, Box, Button, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, IconButton, DialogContentText
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  // Dialog State
  const [open, setOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentCategory, setCurrentCategory] = useState({ id: null, name: '' });

  // Delete Confirmation State
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);

  // --- THIS IS THE MISSING FETCH LOGIC ---
  const fetchCategories = async () => {
    try {
      // Note: We don't need a token here since it's a public GET endpoint
      const response = await fetch('http://localhost:8080/api/categories');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setCategories(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpen = (category = null) => {
    if (category) {
      setIsEditMode(true);
      setCurrentCategory({ id: category.id, name: category.name });
    } else {
      setIsEditMode(false);
      setCurrentCategory({ id: null, name: '' });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // --- THIS IS THE MISSING DELETE DIALOG LOGIC ---
  const handleDeleteDialogOpen = (category) => {
    setCategoryToDelete(category);
    setOpenDeleteDialog(true);
  };

  const handleDeleteDialogClose = () => {
    setCategoryToDelete(null);
    setOpenDeleteDialog(false);
  };

  const handleSaveCategory = async () => {
    const url = isEditMode
      ? `http://localhost:8080/api/categories/${currentCategory.id}`
      : 'http://localhost:8080/api/categories';
    const method = isEditMode ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name: currentCategory.name })
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save category');
      }
      handleClose();
      fetchCategories();
    } catch (err) {
      alert(err.message);
    }
  };
  
  // --- THIS IS THE MISSING DELETE ACTION LOGIC ---
  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return;
    try {
      const response = await fetch(`http://localhost:8080/api/categories/${categoryToDelete.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete category');
      }
      handleDeleteDialogClose();
      fetchCategories();
    } catch (err) {
      alert(err.message);
    }
  };
  
  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error">Error: {error}</Typography>;

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', mt: 4 }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" component="h2">Manage Categories</Typography>
        <Button variant="contained" onClick={() => handleOpen()}>Add New Category</Button>
      </Box>
      <TableContainer>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.map((category) => (
              <TableRow hover key={category.id}>
                <TableCell>{category.id}</TableCell>
                <TableCell>{category.name}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleOpen(category)} color="primary"><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDeleteDialogOpen(category)} color="error"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Reusable Dialog for Add/Edit */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{isEditMode ? 'Edit Category' : 'Add New Category'}</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Category Name"
            type="text"
            fullWidth
            variant="standard"
            value={currentCategory.name}
            onChange={(e) => setCurrentCategory({ ...currentCategory, name: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSaveCategory}>{isEditMode ? 'Save' : 'Add'}</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={openDeleteDialog} onClose={handleDeleteDialogClose}>
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete the category: <strong>{categoryToDelete?.name}</strong>?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Cancel</Button>
          <Button onClick={handleDeleteCategory} color="error">Delete</Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default CategoryManagement;