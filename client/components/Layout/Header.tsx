"use client"

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import ShoppingCart from "../Overlays/ShoppingCart";

function Header() {
  const [showCartOverlay, setCartOverlay] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const pathname = usePathname();

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayCart = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setCartOverlay(!showCartOverlay);  
  };

  const handleCartCountChange = (count: number) => {
    setCartCount(count);
  };

  // Function to check if a link is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      {/* Modern Header */}
      <header className={`modern-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-inner">
          {/* Logo Section */}
          <div className="logo-section">
            <div className="logo-wrapper">
              <Image src="/burger_logo.png" alt="Logo" width={42} height={42} />
            </div>
            <div className="brand-info">
              <h1 className="brand-title">The Burger Shop</h1>
              <span className="brand-tagline">Premium Quality</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="modern-nav">
            <Link 
              href="/" 
              className={`nav-item ${isActive("/") ? "active" : ""}`}
            >
              <span>Home</span>
            </Link>
            <Link 
              href="/menu" 
              className={`nav-item ${isActive("/menu") ? "active" : ""}`}
            >
              <span>Menu</span>
            </Link>
            <Link 
              href="/about" 
              className={`nav-item ${isActive("/about") ? "active" : ""}`}
            >
              <span>About</span>
            </Link>
            
            {/* Modern Cart Button */}
            <button className="cart-btn" onClick={displayCart}>
              <div className="cart-icon-wrapper">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </div>
            </button>
          </nav>
        </div>
      </header>

      {/* Shopping Cart - renders when showCartOverlay is true */}
      {showCartOverlay && (
        <ShoppingCart 
          onClose={() => setCartOverlay(false)}
          onCartCountChange={handleCartCountChange}
        />
      )}
    </>
  )
}

export default Header