import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, 
  Typography, CircularProgress, Box, Button, Dialog, DialogTitle, 
  DialogContent, DialogActions, TextField, IconButton, DialogContentText,
  MenuItem, Select, FormControl, InputLabel
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  // Dialog State
  const [open, setOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({
    id: null, name: '', description: '', price: 0, stockQuantity: 0, imageUrl: '', categoryId: ''
  });

  // Delete Confirmation State
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const fetchProductsAndCategories = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        fetch('http://localhost:8080/api/products'),
        fetch('http://localhost:8080/api/categories')
      ]);
      if (!productsRes.ok || !categoriesRes.ok) throw new Error('Failed to fetch data');
      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsAndCategories();
  }, []);

  const handleOpen = (product = null) => {
    if (product) {
      setIsEditMode(true);
      setCurrentProduct({ ...product, categoryId: product.category.id });
    } else {
      setIsEditMode(false);
      setCurrentProduct({ id: null, name: '', description: '', price: 0, stockQuantity: 0, imageUrl: '', categoryId: '' });
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct({ ...currentProduct, [name]: value });
  };

  const handleDeleteDialogOpen = (product) => {
    setProductToDelete(product);
    setOpenDeleteDialog(true);
  };
  const handleDeleteDialogClose = () => setOpenDeleteDialog(false);

  const handleSaveProduct = async () => {
    const url = isEditMode
      ? `http://localhost:8080/api/products/${currentProduct.id}`
      : 'http://localhost:8080/api/products';
    const method = isEditMode ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(currentProduct)
      });
      if (!response.ok) throw new Error('Failed to save product');
      handleClose();
      fetchProductsAndCategories();
    } catch (err) {
      alert(err.message);
    }
  };
  
  const handleDeleteProduct = async () => {
    if (!productToDelete) return;
    try {
      const response = await fetch(`http://localhost:8080/api/products/${productToDelete.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to delete product');
      handleDeleteDialogClose();
      fetchProductsAndCategories();
    } catch (err) {
      alert(err.message);
    }
  };
  
  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Typography color="error">Error: {error}</Typography>;

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', mt: 4 }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" component="h2">Manage Products</Typography>
        <Button variant="contained" onClick={() => handleOpen()}>Add New Product</Button>
      </Box>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>${product.price.toFixed(2)}</TableCell>
                <TableCell>{product.stockQuantity}</TableCell>
                <TableCell>{product.category.name}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleOpen(product)} color="primary"><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDeleteProduct(product)} color="error"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Product Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>{isEditMode ? 'Edit Product' : 'Add New Product'}</DialogTitle>
        <DialogContent>
          <TextField name="name" label="Product Name" value={currentProduct.name} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="description" label="Description" value={currentProduct.description} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="price" label="Price" type="number" value={currentProduct.price} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="stockQuantity" label="Stock Quantity" type="number" value={currentProduct.stockQuantity} onChange={handleChange} fullWidth margin="dense" />
          <TextField name="imageUrl" label="Image URL" value={currentProduct.imageUrl} onChange={handleChange} fullWidth margin="dense" />
          <FormControl fullWidth margin="dense">
            <InputLabel>Category</InputLabel>
            <Select name="categoryId" value={currentProduct.categoryId} label="Category" onChange={handleChange}>
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>{cat.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSaveProduct}>{isEditMode ? 'Save' : 'Add'}</Button>
        </DialogActions>
      </Dialog>
      
      {/* Delete Confirmation is missing for simplicity, but you can add it just like in CategoryManagement */}
    </Paper>
  );
};

export default ProductManagement;