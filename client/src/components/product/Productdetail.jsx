import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './Product.scss';
import { GetProduct } from '../function/Product';

export const Productdetail = () => {
  const { productId } = useParams();
  const [productDetail, setProductDetail] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();
  

  useEffect(() => {
    const fetchProductDetail = async () => {
      try {
        const productsData = await GetProduct();
        const product = productsData.find(p => p._id === productId);
        setProductDetail(product);
      } catch (error) {
        console.error('Failed to fetch product details:', error);
      }
    };
    fetchProductDetail();
  }, [productId]);

  const MAX_QUANTITY = 50;

const handleQuantityChange = (change) => {
  setQuantity(prevQuantity => {
    const newQuantity = prevQuantity + change;
    return Math.max(1, Math.min(newQuantity, MAX_QUANTITY));
  });
};


    const getImagePath = (image) => {
    if (!image) return '';
    return `http://localhost:5000/uploads/${image.replace(/\s/g, '%20')}`;
  };


  const handleAddToCart = () => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    if (!userInfo) {
      navigate('/login');
      return;
    }
    const cartItem = { ...productDetail, quantity };
    const existingCartItems = JSON.parse(localStorage.getItem('cart')) || [];
    // Check if item is already in cart
  const itemIndex = existingCartItems.findIndex(item => item._id === cartItem._id);

  if (itemIndex !== -1) {
    // Update quantity if item exists
    existingCartItems[itemIndex].quantity += quantity;
  } else {
    // Add new item
    existingCartItems.push(cartItem);
  }
  localStorage.setItem('cart', JSON.stringify(existingCartItems));
  alert('Item added to cart!');
  };


  if (!productDetail) {
    return <div>Loading...</div>;
  }
  const imagePath = `/${productDetail.image}`;
  console.log('Image Path:', imagePath);

  return (
    <div className='product-detail'>
      <div className='left-container'>
        <img src={getImagePath(imagePath)} alt={productDetail.title} />
      </div>
      <div className='right-container'>
        <p className='product-title'>{productDetail.title}</p>
        <p className='product-description'>Detail: {productDetail.description}</p>
        <p className='product-price'>Price: Rs.{productDetail.price}</p>
        <div className='quantity-cart'>
          <div className='quantity'>
          <p>Quantity:</p>
            <button onClick={() => handleQuantityChange(-1)}>-</button>
            <p>{quantity}</p>
            <button onClick={() => handleQuantityChange(1)} disabled={quantity >= MAX_QUANTITY}>+</button>
          </div>
          <div className='btn-add-to-cart'>
            <button onClick={handleAddToCart}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};