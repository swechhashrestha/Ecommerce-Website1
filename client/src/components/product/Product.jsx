import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Product.scss';
import { GetProduct } from '../function/Product';
import { sortByPrice } from '../function/sortProduct';

export const Product = () => {
  const [products, setProducts] = useState([]);
  const [descending, setDescending] = useState(false);
  const navigate = useNavigate();

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await GetProduct();
        setProducts(res);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
     const sorted = sortByPrice(products, descending)
     setDescending(descending);
    setProducts(sorted)
  }, [descending])

  

  const getImagePath = (image) => {
    if (!image) return '';
    return `http://localhost:5000/uploads/${image.replace(/\s/g, '%20')}`;
  };

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="product-container">
      <div className="sort-bar">
    <button
      className="sort-button"
      onClick={() => setDescending(!descending)}
     
    >
      Sort by Price {descending ? '↓' : '↑'}
    </button>
  </div>


      {/* Product grid */}
      {products.length === 0 ? (
        <p>Loading products...</p>
      ) : (
        <div className="product">
              
          {products.map((product) => (
            <div
              key={product._id}
              className="product-item"
              onClick={() => handleProductClick(product._id)}
            >
              <div>
                <img src={getImagePath(product.image)} alt={product.title} />
                <p>{product.title}</p>
                <p>Price: {product.price}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
