"use client"

import "../../../../styles/menu.css";


import PageTitle from "../../../../components/Card/PageTitle";
import ShoppingCart from "../../../../components/Overlays/ShoppingCart";
import CustomerInfo from "../../../../components/Forms/CustomerInfo";
import Link from "next/link";
import { useEffect, useState } from "react";




function Checkout() {

  const [currentExpDate, setCurrentExpDate] = useState("");
  const [maxExpDate, setMaxExpDate] = useState("");

  useEffect(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const current = `${year}-${month}`;

    const maxYear = year + 100;
    const max = `${maxYear}-${month}`;

    setCurrentExpDate(current);
    setMaxExpDate(max);
  }, []);

  return(
      <>
          <div className="checkout-page">
            <PageTitle title="Checkout"/>
            <div className="order-details">
              <ShoppingCart/>
            </div>

            <form>
              <div className="cusotmer-info">   
                <div className="cusotmer-info-field">
                    <label htmlFor="name">Full Name<sup>*</sup></label>
                    <input  name="custName" 
                            id="name" 
                            placeholder="John Doe" 
                            type="text" 
                            required
                            pattern="^[A-Za-z]+(?:\s[A-Za-z]+)+$"/>
                </div>

                <div className="cusotmer-info-field">
                    <label htmlFor="mail">E-mail<sup>*</sup></label>
                    <input  name="custEmail" 
                            id="mail" 
                            placeholder="JDoe123@domain.com" 
                            type="email" 
                            required />
                </div>

                <div className="cusotmer-info-field">
                    <label htmlFor="phone">Phone number<sup>*</sup></label>
                    <input  name="custPhone" 
                            id="phone" 
                            placeholder="(nnn) nnn-nnnn" 
                            type="tel" 
                            required
                            pattern="^\d{10}$|^(\(\d{3}\)\s*)?\d{3}[\s-]?\d{4}$" />
                </div>
              </div>

              <div className="payment-info">
                <div className="payment-info-field">
                    <label htmlFor="cardName">Full Name<sup>*</sup></label>
                    <input  name="custName" 
                            id="cardName" 
                            placeholder="John Doe" 
                            type="text" 
                            required
                            pattern="^[A-Za-z]+(?:\s[A-Za-z]+)+$" />
                </div>
                <div className="payment-info-field">
                  <label htmlFor="cardNumber">Credit Card Number<sup>*</sup></label>
                  <input  name="cardNumber" 
                          id="cardNumber" 
                          type="text" 
                          required 
                          pattern="^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\d{3})\d{11})$"/>
                </div>
                <div className="payment-info">
                  <label htmlFor="cardExpDate">Expiration Date<sup>*</sup></label>
                  <input  type="month"
                          id="cardExpDate"
                          name="cardExpDate"
                          defaultValue={currentExpDate}
                          min={currentExpDate}
                          max={maxExpDate}
                          required
                          pattern="\d{4}-\d{2}" />
                </div>

                <div className="payment-info">
                  <label htmlFor="cardCVV">CVV<sup>*</sup></label>
                  <input  name="cardCVV" 
                          id="cardCVV" 
                          required 
                          pattern="^\d{3,4}$" type="text"/>
                </div>
              </div>

              <div className="customer-info-field">
                <label htmlFor="cardZip">ZIP Code<sup>*</sup></label>
                <input  type="text"
                        id="cardZip"
                        name="cardZip"
                        placeholder="12345 or 12345-6789"
                        required
                        pattern="^\d{5}(-\d{4})?$" />
                </div>
              <Link href="/recommended/checkout/complete" ><input type="submit" id="subButton" value="Checkout" /></Link>
            </form>

          </div>
      </>
  )
}

export default Checkout