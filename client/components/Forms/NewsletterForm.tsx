
function NewsletterForm() {
    return (
        // change class name and css
        <>
            <section className="rate-us-section">  
                <div className="newsletter-form">
                <input 
                    type="email" 
                    placeholder="email@domain.com" 
                    className="email-input" 
                />
                <button className="signup-btn">Sign up</button>
                </div>
            </section>
        </>
        
    );
}

export default NewsletterForm