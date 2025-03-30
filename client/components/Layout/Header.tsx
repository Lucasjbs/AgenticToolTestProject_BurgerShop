import Image from "next/image";

function Header() {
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
        </>
    )
}

export default Header