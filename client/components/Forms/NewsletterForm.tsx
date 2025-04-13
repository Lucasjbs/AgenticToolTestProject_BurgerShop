'use client'

import React, {ChangeEvent, MouseEvent, useEffect, useRef, useState} from 'react';
import Coupon from '../Overlays/Coupon';

function NewsletterForm() {

    const [showCouponOverlay, setCouponOverlay] = useState(false);
    const [emailValue, setEmailValue] = useState('');
    const emailRef = useRef<HTMLInputElement>(null);

    const closeCoupon = (event : React.MouseEvent) => {
        setCouponOverlay(false);
    }; 

    const EmailChange = (event : ChangeEvent<HTMLInputElement>) => {
        setEmailValue(event.target.value);
    }

    const EmailSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const isValid = emailRef.current?.checkValidity();
        if (isValid && emailValue !== "") {
            console.log("valid Email", emailValue)
            setCouponOverlay(true);
        } 
    }

    return (
        // change class name and css
        <>
            <div className="newsletter-form">
                <p>
                    Sign up for our newsletter for updates and coupons!
                </p>
                <form id="newsletter" method='POST' onSubmit={EmailSubmit}>
                    <input
                    value={emailValue}
                    onChange={EmailChange}
                    ref={emailRef}
                    name='newsEmail'
                    type="email" 
                    placeholder="JDoe123@domain.com"
                    className="email-input"
                    />
                    <button className="signup-btn" >Sign up</button>
                </form>
                
                {showCouponOverlay && 
                <>
                    <div className="coupon-overlay" onClick={closeCoupon}></div>
                        <Coupon message="Enjoy the newsletter, here's a 5% off coupon on us"
                        discount={5}
                        code="NEWS5"
                        />
                    
                </>
                }
            </div>
        </>
        
    );
}

export default NewsletterForm