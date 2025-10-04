import React, { useState, useEffect } from 'react';
import './Home.scss';
import img1 from '../../assets/images/items/one.png';
import img2 from '../../assets/images/items/two.png';
import img3 from '../../assets/images/items/three.png';
import img4 from '../../assets/images/items/four.png';
import img5 from '../../assets/images/items/five.png';
import img6 from '../../assets/images/items/six.png';
import img7 from '../../assets/images/items/seven.png';

export const Home = () => {
  const images = [img1, img2, img3, img4, img5, img6, img7];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className='home'>
      {/* Slider / Banner */}
      <div className='watch-container'>
        <p>Elegant Gems & Jewelry, <br /> where luxury meets sparkle!</p>
        <img src={images[currentImageIndex]} alt={`Image ${currentImageIndex + 1}`} />
      </div>
    </div>
  );
};
