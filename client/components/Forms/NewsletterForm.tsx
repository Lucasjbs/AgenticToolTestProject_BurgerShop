
function NewsletterForm() {
    return (
        // change class name and css
        <>
            <div className="newsletter-form">
                <p>
                    Sign up for our newsletter for updates and coupons!
                </p>
                <input 
                    type="email" 
                    placeholder="email@domain.com" 
                    className="email-input" 
                />
                <button className="signup-btn">Sign up</button>
            </div>
        </>
        
    );
}

export default NewsletterForm