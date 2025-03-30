import React, { useState, useRef, useEffect } from "react";
import Head from "next/head";
import Image from "next/image";
import Mission from "../components/Card/Mission";
import ContactForm from "../components/Forms/ContactForm";

const HomePage: React.FC = () => {
  // State for burger slider
  const [currentBurgerIndex, setCurrentBurgerIndex] = useState(0);
  const burgers = [
    { src: "/burger1.png", label: "Avocado" },
    { src: "/burger2.png", label: "Bacon deluxe" },
    { src: "/burger3.png", label: "deluxe" },
  ];

  // Refs for the slider
  const sliderRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  // Functions for burger slider
  const nextBurger = () => {
    setCurrentBurgerIndex((prev) => (prev + 1) % burgers.length);
  };

  const prevBurger = () => {
    setCurrentBurgerIndex((prev) => (prev - 1 + burgers.length) % burgers.length);
  };

  // Mouse event handlers for swiping
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!sliderRef.current) return;
    
    isDraggingRef.current = true;
    startXRef.current = e.pageX;
    scrollLeftRef.current = currentBurgerIndex;
    
    // Change cursor to grabbing
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grabbing';
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !sliderRef.current) return;
    
    // Calculate distance moved
    const x = e.pageX;
    const distance = startXRef.current - x;
    
    // Determine if we should change the slide (using a threshold)
    const threshold = 50; // px
    if (distance > threshold) {
      nextBurger();
      isDraggingRef.current = false;
    } else if (distance < -threshold) {
      prevBurger();
      isDraggingRef.current = false;
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseLeave = () => {
    if (isDraggingRef.current) {
      handleMouseUp();
    }
  };

  // Touch event handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!sliderRef.current) return;
    
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].pageX;
    scrollLeftRef.current = currentBurgerIndex;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    
    const x = e.touches[0].pageX;
    const distance = startXRef.current - x;
    
    const threshold = 50;
    if (distance > threshold) {
      nextBurger();
      isDraggingRef.current = false;
    } else if (distance < -threshold) {
      prevBurger();
      isDraggingRef.current = false;
    }
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  useEffect(() => {
    // Set initial cursor style
    if (sliderRef.current) {
      sliderRef.current.style.cursor = 'grab';
    }
  }, []);

  return (
    <div className="burger-shop-home">
      <Head>
        <title>The Burger Shop - Home</title>
        <meta name="description" content="Delicious burgers and more" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Header with backdrop */}
      <header className="header-container">
        <div className="header-content">
          <div className="logo-container">
            <div className="burger-icon">
              <Image src="/burger_logo.png" alt="Logo" width={50} height={50} />
            </div>
            <h1 className="brand-name">The Burger Shop</h1>
          </div>
          <div className="backdrop-container">
            <Image 
              src="/header_backdrop.png" 
              alt="Header backdrop" 
              layout="fill" 
              objectFit="cover" 
              className="header-backdrop" 
            />
          </div>
          <nav className="nav-links">
            <a href="#" className="nav-link active">Home</a>
            <a href="#" className="nav-link">Menu</a>
            <a href="#" className="nav-link">About</a>
            <a href="#" className="cart-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h2 className="hero-title">Our Top Sellers!</h2>
          <p className="hero-subtitle">Order Now!</p>
          <button className="browse-btn">Browse</button>
        </div>
        <div className="hero-image-container">
          <div 
            className="burger-image"
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <Image 
              src={burgers[currentBurgerIndex].src}
              alt={`Delicious ${burgers[currentBurgerIndex].label} burger`}
              width={400}
              height={400}
              objectFit="cover"
              draggable={false}
            />
            <div className="burger-label">{burgers[currentBurgerIndex].label}</div>
            <div className="slider-indicators">
              {burgers.map((_, index) => (
                <span 
                  key={index} 
                  className={`slider-dot ${index === currentBurgerIndex ? 'active' : ''}`}
                  onClick={() => setCurrentBurgerIndex(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-container">
          <Image
            src="/BurgerShopMap.png"
            alt="Map location of The Burger Shop"
            width={1200}
            height={600}
            objectFit="contain"
            layout="responsive"
          />  
        </div>
      </section>

      {/* Rate Us Section */}
      <section className="rate-us-section">
        <h2 className="section-title">Rate Us!</h2>
        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span key={star} className="star">★</span>
          ))}
        </div>
        <p className="newsletter-text">Sign up for our newsletter for updates and coupons!</p>
        <div className="newsletter-form">
          <input 
            type="email" 
            placeholder="email@domain.com" 
            className="email-input" 
          />
          <button className="signup-btn">Sign up</button>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="social-section">
        <h2 className="section-title">Follow us on Social Media!</h2>
        <div className="social-icons">
          <a href="#" className="social-link">
            <div className="social-circle black-circle">f</div>
          </a>
          <a href="#" className="social-link">
            <div className="social-circle black-circle">📷</div>
          </a>
          <a href="#" className="social-link">
            <div className="social-circle black-circle">P</div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <p className="address">1234 Burger Street</p>
            <p className="location">Burgertown, AA, 12345</p>
            <p className="phone">+1 (555) 555-5555</p>
          </div>
          <div className="hours-info">
            <p className="weekday">Mon-Fri: 11am-9pm</p>
            <p className="saturday">Sat: 11am-10pm</p>
            <p className="sunday">Sun: 2pm-8pm</p>
          </div>
          <div className="footer-social">
            <a href="#" className="footer-social-link">f</a>
            <a href="#" className="footer-social-link">📷</a>
            <a href="#" className="footer-social-link">P</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;