"use client"

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import PageTitle from "../../../../../components/Card/PageTitle";
import ShoppingCart from "../../../../../components/Overlays/ShoppingCart";
import "../../../../../styles/checkout.css";

function Checkout() {
  const router = useRouter();
  const [currentExpDate, setCurrentExpDate] = useState("");
  const [maxExpDate, setMaxExpDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [formData, setFormData] = useState({
    custName: "",
    custEmail: "",
    custPhone: "",
    cardName: "",
    cardNumber: "",
    cardExpDate: "",
    cardCVV: "",
    cardZip: ""
  });

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const current = `${year}-${month}`;

    const maxYear = year + 100;
    const max = `${maxYear}-${month}`;

    setCurrentExpDate(current);
    setMaxExpDate(max);
    setFormData(prev => ({ ...prev, cardExpDate: current }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      if (!formData.custName || !formData.custEmail || !formData.custPhone || 
          !formData.cardName || !formData.cardNumber || !formData.cardExpDate || 
          !formData.cardCVV || !formData.cardZip) {
        alert("Please fill in all required fields.");
        return;
      }

      // Get current cart data
      const cartResponse = await fetch("http://localhost:8080/api/checkout/get-by-token", {
        method: "GET",
        headers: {
          "user_token": "34n1r#9tokeng",
        },
      });

      if (!cartResponse.ok) {
        throw new Error("Failed to get cart data");
      }

      const cartData = await cartResponse.json();
      
      if (!cartData.checkout_line_items || cartData.checkout_line_items.length === 0) {
        alert("Your cart is empty. Please add items to your cart first.");
        router.push("/menu");
        return;
      }

      // Submit order
      const orderData = {
        user_token: "34n1r#9tokeng",
        customer_info: {
          name: formData.custName,
          email: formData.custEmail,
          phone: formData.custPhone
        },
        payment_info: {
          card_name: formData.cardName,
          card_number: formData.cardNumber,
          card_exp_date: formData.cardExpDate,
          card_cvv: formData.cardCVV,
          card_zip: formData.cardZip
        },
        cart_data: cartData
      };

      // need to create endpoint
      const response = await fetch("http://localhost:8080/api/checkout/submit-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "user_token": "34n1r#9tokeng",
        },
        body: JSON.stringify(orderData)
      });

      if (!response.ok) {
        throw new Error("Failed to submit order");
      }

      console.log("Order submitted successfully");
      
      // Navigate to completion page
      router.push("/recommended/checkout/complete");
      
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Failed to submit order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="checkout-page">
        <PageTitle title="Checkout"/>
        
        <div className="checkout-container">
          <div className="checkout-left">
            <div className="order-details">
              <ShoppingCart 
                isOverlay={false}              
                showCheckoutButton={false}     
                showRemoveButtons={false}     
                showSignInForm={false}        
                customTitle="Order Summary"
              />
            </div>
            <button 
              className="view-cart-details-btn"
              onClick={() => setShowCart(true)}
              type="button"
              style={{
                marginTop: "1rem",
                padding: "0.5rem 1rem",
                backgroundColor: "var(--primary-color)",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              View Cart Details
            </button>
          </div>

          <div className="checkout-right">
            <form onSubmit={handleSubmit}>
              <div className="customer-info">
                <h3>Customer Information</h3>
                
                <div className="customer-info-field">
                  <label htmlFor="name">Full Name<sup>*</sup></label>
                  <input  
                    name="custName" 
                    id="name" 
                    placeholder="John Doe" 
                    type="text" 
                    required
                    value={formData.custName}
                    onChange={handleInputChange}
                    pattern="^[A-Za-z]+(?:\s[A-Za-z]+)+$"
                  />
                </div>

                <div className="customer-info-field">
                  <label htmlFor="mail">E-mail<sup>*</sup></label>
                  <input  
                    name="custEmail" 
                    id="mail" 
                    placeholder="JDoe123@domain.com" 
                    type="email" 
                    required
                    value={formData.custEmail}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="customer-info-field">
                  <label htmlFor="phone">Phone number<sup>*</sup></label>
                  <input  
                    name="custPhone" 
                    id="phone" 
                    placeholder="(nnn) nnn-nnnn" 
                    type="tel" 
                    required
                    value={formData.custPhone}
                    onChange={handleInputChange}
                    pattern="^\d{10}$|^(\(\d{3}\)\s*)?\d{3}[\s-]?\d{4}$"
                  />
                </div>
              </div>

              <div className="payment-info">
                <h3>Payment Information</h3>
                
                <div className="payment-info-field">
                  <label htmlFor="cardName">Full Name<sup>*</sup></label>
                  <input  
                    name="cardName" 
                    id="cardName" 
                    placeholder="John Doe" 
                    type="text" 
                    required
                    value={formData.cardName}
                    onChange={handleInputChange}
                    pattern="^[A-Za-z]+(?:\s[A-Za-z]+)+$"
                  />
                </div>
                
                <div className="payment-info-field">
                  <label htmlFor="cardNumber">Credit Card Number<sup>*</sup></label>
                  <input  
                    name="cardNumber" 
                    id="cardNumber" 
                    type="text" 
                    required
                    value={formData.cardNumber}
                    onChange={handleInputChange}
                    pattern="^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$"
                  />
                </div>
                
                <div className="payment-info-field">
                  <label htmlFor="cardExpDate">Expiration Date<sup>*</sup></label>
                  <input  
                    type="month"
                    id="cardExpDate"
                    name="cardExpDate"
                    value={formData.cardExpDate}
                    onChange={handleInputChange}
                    min={currentExpDate}
                    max={maxExpDate}
                    required
                    pattern="\d{4}-\d{2}"
                  />
                </div>

                <div className="payment-info-field">
                  <label htmlFor="cardCVV">CVV<sup>*</sup></label>
                  <input  
                    name="cardCVV" 
                    id="cardCVV" 
                    required
                    value={formData.cardCVV}
                    onChange={handleInputChange}
                    pattern="^\d{3,4}$" 
                    type="text"
                  />
                </div>

                <div className="payment-info-field">
                  <label htmlFor="cardZip">ZIP Code<sup>*</sup></label>
                  <input  
                    type="text"
                    id="cardZip"
                    name="cardZip"
                    placeholder="12345 or 12345-6789"
                    required
                    value={formData.cardZip}
                    onChange={handleInputChange}
                    pattern="^\d{5}(-\d{4})?$"
                  />
                </div>
              </div>

              <div className="checkout-actions">
                <button 
                  type="button"
                  className="back-button secondary-button"
                  onClick={() => router.push("/recommended")}
                  disabled={isSubmitting}
                >
                  Back to Add-ons
                </button>
                
                <button 
                  type="submit"
                  className="submit-button primary-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing..." : "Complete Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Shopping Cart Overlayshows when "View Cart Details" is clicked */}
      {showCart && (
        <ShoppingCart
          onClose={() => setShowCart(false)}
          isOverlay={true}
          showCheckoutButton={false}        
          showRemoveButtons={true}         
          showSignInForm={false}
          customTitle="Order Details"
        />
      )}
    </>
  );
}

export default Checkout;