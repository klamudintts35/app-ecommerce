import React from 'react';
import './Hero.css';
import hand_icon from '../Assest/hand_icon.png';
import arrow from '../Assest/arrow.png';
import hero_image from '../Assest/hero_image.png';
const Hero = () => {
    return (
        <div className='hero'>
            <div className="hero-left">
                    <h2>NEW ARRIVALS ONLY</h2>
                    <div className="hand-icon-container">
                        <div className="hand-hand-icon">
                        <p>New</p>
                        <img src={hand_icon} alt="Hand Icon" />
                        </div>
                        <p>collections</p>
                        <p>for everyone</p>
                    </div>
                    <div className="hero-latest-btn">
                        <div>Latest Collection</div>
                        <img src={arrow} alt="" />
                    </div>
            </div>
                
            <div className="hero-right">
                    <img src={hero_image} alt="Hero" />
            </div>
        </div>
    );
}

export default Hero
