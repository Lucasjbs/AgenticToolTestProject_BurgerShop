"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";
import PageTitle from "../../../components/Card/PageTitle";
import Recommendations from "../../../components/Card/Recommendations";
import ShoppingCart from "../../../components/Overlays/ShoppingCart"; 
import "../../../styles/checkout.css";

function RecommendedItems() {
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCart, setShowCart] = useState(false); 


  const handleCartCheckout = () => {
    router.push("/recommended/checkout");
    setShowCart(false); 
  };

  const handleProceedToCheckout = async () => {
    setIsProcessing(true);
    
    try {
      const response = await fetch("http://localhost:8080/api/checkout/get-by-token", {
        method: "GET",
        headers: {
          "user_token": "34n1r#9tokeng",
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.checkout_line_items && data.checkout_line_items.length > 0) {
          router.push("/recommended/checkout");
        } else {
          alert("Your cart is empty. Please add items to your cart first.");
        }
      } else {
        router.push("/recommended/checkout");
      }
    } catch (error) {
      console.error("Error checking cart:", error);
      router.push("/recommended/checkout");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSkipAddOns = () => {
    router.push("/recommended/checkout");
  };

  return (
    <>
      <div className="recommended-items-page">
        <PageTitle title="Recommended Add-ons"/>
        
        <div className="recommendations-intro">
          <p>Complete your order with these delicious add-ons!</p>
        </div>
        
        <div className="recommended-items">
          <Recommendations />
        </div>
        
        <div className="checkout-actions">
          {/* Add View Cart button */}
          <button 
            className="view-cart-button secondary-button"
            onClick={() => setShowCart(true)}
            disabled={isProcessing}
          >
            View Cart
          </button>
          
          <button 
            className="skip-button secondary-button"
            onClick={handleSkipAddOns}
            disabled={isProcessing}
          >
            Skip Add-ons
          </button>
          
          <button 
            className="checkout-button primary-button"
            onClick={handleProceedToCheckout}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Proceed to Checkout"}
          </button>
        </div>
      </div>

      {/* Shopping Cart Overlay */}
      {showCart && (
        <ShoppingCart
          onClose={() => setShowCart(false)}
          isOverlay={true}
          showCheckoutButton={true}
          showRemoveButtons={true}
          showSignInForm={false}
          customTitle="Cart with Add-ons"
          customCheckoutText="Continue to Payment"
          onCustomAction={handleCartCheckout}
        />
      )}
    </>
  );
}

export default RecommendedItems;