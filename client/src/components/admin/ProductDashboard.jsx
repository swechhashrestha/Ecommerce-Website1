import React, { useEffect, useState } from 'react';
import './Dashboard.scss';
import { GetProduct, AddProduct, DeleteProduct, EditProduct, UploadProduct } from '../function/Product';

export const ProductDashboard = ({ selectedSection }) => {
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [newProduct, setNewProduct] = useState({ title: '', description: '', price: '', image: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [file, setFile] = useState(null);
  
  const sortByPriceAsc = () => {
  const sorted = [...products].sort((a, b) => a.price - b.price);
  setProducts(sorted);
};
const sortByPriceDesc = () => sortByPrice(true);

const sortByTitleAsc = () => {
  const sorted = [...products].sort((a, b) => a.title.localeCompare(b.title));
  setProducts(sorted);
};

const sortByTitleDesc = () => {
  const sorted = [...products].sort((a, b) => b.title.localeCompare(a.title));
  setProducts(sorted);
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const productsData = await GetProduct();
      if (Array.isArray(productsData)) {
        setProducts(productsData);
        if (productsData.length > 0) {
          setSelectedProductId(productsData[0]._id);
        }
      } else {
        console.log('Unexpected data format:', productsData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const ImageHandler = (e) => {
    const file = e.target.files[0];
    setFile(file);
    setNewProduct(prev => ({ ...prev, image: file.name }));
    console.log(file.name);
  };

  const handleAddProduct = async () => {
    const price = parseFloat(newProduct.price.trim());

  if (isNaN(price) || price < 0) {
    alert('Price must be a non-negative number.');
    return;
  }

  try {
    await AddProduct({ ...newProduct, price });
      if (file) {
        const formData = new FormData();
        formData.append('product', file);
        await UploadProduct(formData);
      }
      setShowAddProduct(false);
      fetchProducts();
      setNewProduct({ title: '', description: '', price: '', image: '' });
      setFile(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await DeleteProduct(productId);
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setIsEditing(true);
  };

  const handleSaveProduct = async () => {
    const price = parseFloat(String(editingProduct.price).trim());

  if (isNaN(price) || price < 0) {
    alert('Price must be a non-negative number.');
    return;
  }

  try {
    await EditProduct({ ...editingProduct, price }); 
      setIsEditing(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.log(error);
    }
  };

  const handleCloseEdit = () => {
    setIsEditing(false);
    setEditingProduct(null);
  };

  const handleAddProductClick = () => {
    setShowAddProduct(true);
  };

  const handleCloseProduct = () => {
    setShowAddProduct(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditingProduct(prevProduct => ({
      ...prevProduct,
      [name]: value
    }));
  };

  // Get proper image path
  const getImagePath = (image) => {
    if (!image) return '';
    return `http://localhost:5000/uploads/${image.replace(/\s/g, '%20')}`;
  };

  // ---------------- Bubble Sort Functions ----------------
  

  const sortByPrice = (descending) => {
    const sorted = [...products];
    for (let i = 0; i < sorted.length - 1; i++) {
      for (let j = 0; j < sorted.length - i - 1; j++) {
        const useDescending = Number(sorted[j].price) < Number(sorted[j + 1].price)
        const useAscending = Number(sorted[j].price) > Number(sorted[j + 1].price)
        if (descending ? useDescending : useAscending) {
          [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
        }
      }
    }
    setProducts(sorted);
  };

  // const sortByTitleAsc = (titleAscending) => {
  //   const sorted = [...products];
  //   for (let i = 0; i < sorted.length - 1; i++) {
  //     for (let j = 0; j < sorted.length - i - 1; j++) {
  //       const useTitleAscending=(sorted[j].title.toLowerCase() > sorted[j + 1].title.toLowerCase())
  //       const useTitleDescending=(sorted[j].title.toLowerCase() < sorted[j + 1].title.toLowerCase())
  //       if  (titleAscending?useTitleAscending:useTitleDescending){
  //         [sorted[j], sorted[j + 1]] = [sorted[j + 1], sorted[j]];
  //       }
  //     }
  //   }
  //   setProducts(sorted);
  // };



  return (
    <>
      <div className='dashboard-actions'>
        <button onClick={handleAddProductClick}>Add Product</button>
        <span>Sort by Price: </span>
        <button onClick={sortByPriceAsc}>Low → High</button>
        <button onClick={sortByPriceDesc}>High → Low</button>
        <span>Sort by Title: </span>
        <button onClick={sortByTitleAsc}>A → Z</button>
        <button onClick={sortByTitleDesc}>Z → A</button>
      </div>

      <div className='dashboard-table'>
        {showAddProduct && (
          <div className='add-product'>
            <button onClick={handleCloseProduct} className='close-mark'>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div>
              <label>Title:</label>
              <input
                type='text'
                value={newProduct.title}
                onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
              />
            </div>
            <div>
              <label>Description:</label>
              <textarea
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              ></textarea>
            </div>
            <div>
              <label>Price:</label>
              <input
                type="text"
                value={newProduct.price}
                onChange={(e) => {
                setNewProduct({ ...newProduct, price: e.target.value });}}
                />
            </div>
            <div>
              <input type='file' onChange={ImageHandler} />
            </div>
            <div>
              <button onClick={handleAddProduct}>Add Product</button>
            </div>
          </div>
        )}

        <table>
          <thead>
            <tr>
              <th>S.N</th>
              <th>Image</th>
              <th>Title</th>
              <th>Description</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(products) && products.length > 0 ? (
              products.map((product, index) => (
                <tr key={product._id}>
                  <td>{index + 1}</td>
                  <td>
                    {product.image ? (
                      <img
                        src={getImagePath(product.image)}
                        alt={product.title}
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                    ) : (
                      'No Image'
                    )}
                  </td>
                  <td>{product.title}</td>
                  <td>{product.description}</td>
                  <td>{product.price}</td>
                  <td className='action-button'>
                    <button onClick={() => handleEditProduct(product)}>Edit</button>
                    <button onClick={() => handleDeleteProduct(product._id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No products found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isEditing && (
        <div className='add-product edit-product'>
          <button onClick={handleCloseEdit} className='close-mark'>
            <i className="fa-solid fa-xmark"></i>
          </button>
          <div>
            <label>Title:</label>
            <input type='text' name='title' value={editingProduct.title} onChange={handleInputChange} />
          </div>
          <div>
            <label>Description:</label>
            <textarea name='description' value={editingProduct.description} onChange={handleInputChange}></textarea>
          </div>
          <div>
            <label>Price:</label>
            <input type='number' name='price' value={editingProduct.price} onChange={handleInputChange} />
          </div>
          <div>
            <button onClick={handleSaveProduct}>Save</button>
          </div>
        </div>
      )}
    </>
  );
};
