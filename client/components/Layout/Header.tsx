"use client"

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import ShoppingCart from "../Overlays/ShoppingCart";

function Header() {
  const [showCartOverlay, setCartOverlay] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // Function to check if a link is active
  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

    return (
        <>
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
                        <Link href="/" className="nav-link active">Home</Link>
                        <Link href="/menu" className="nav-link">Menu</Link>
                        <Link href="/about" className="nav-link">About</Link>
                        <a id="cart-button" onClick={displayCart}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                          </svg>
                        </a>

                        {showCartOverlay &&
                          <div className="shopping-cart-overlay" >
                            <div className="shopping-cart-popup">
                              <ShoppingCart/>
                            </div>
                          </div>
                          
                        }
                      </nav>
                    </div>
                  </header>
        </>
    )
}

export default Header