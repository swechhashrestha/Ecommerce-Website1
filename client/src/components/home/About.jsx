import React from 'react'
import img from '../../assets/images/items/one.png';
export const About = () => {

    return (
        <div className='about'>
            <div className='about-left-container'>
                <h2>About Us</h2>
                <p>
                Welcome to Elegant Gems & Jewelry, where timeless elegance meets modern craftsmanship. Founded with a passion
                    for beauty and detail, we offer a curated collection of fine jewelry designed to celebrate life's most precious moments.
                 </p>
                 <p>
                    Elegant Gems & Jewelry is the most reliable brand for online jewelry items delivery in Bhaktapur, Nepal.
                    We are always making a constant effort to make your special moments unforgettable.

                    At Elegant Gems & Jewelry, we believe that jewelry is more than just an accessory — it's a reflection of 
                    your story, your milestones, and your unique style. Whether you're searching for the perfect gift, 
                    a personal keepsake, or a symbol of love, we are honored to be part of your journey. 
                    Discover the sparkle that speaks to you.
                </p>
                 <p>
                    ✨ Crafted with love. Worn with pride.
                </p>
            </div>
            <div className='image-container'>
                <img src={img}/>
            </div>
        </div>
    )
}
