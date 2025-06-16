import React, { useEffect, useState } from "react";
import "../../styles/ShoppingCart.css";

interface Ingredient {
  ingredient_id: number;
  ingredient_name: string;
  price: number;
}

interface CheckoutLineItem {
  burger_id: number;
  price: number;
  burger_name: string;
  image_url: string;
  removed_ingredients: Ingredient[];
  ingredient_list: Ingredient[];
}

interface CheckoutData {
  id: number;
  user_token: string;
  user_name: string;
  subtotal: number;
  tax: number;
  total: number;
  created_at: string;
  checkout_line_items: CheckoutLineItem[];
}

interface SavedItem {
    burger_id?: number;
    ingredient_list?: number[];
}

interface ShoppingCartProps {
    onClose: () => void;
}

function ShoppingCart({ onClose }: ShoppingCartProps) {
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);

    // removing items from cart
    async function removeItem(indexToRemove: number) {
        if (!checkout) return;
    
        const updatedItems = checkout.checkout_line_items.filter((_, index) => index !== indexToRemove);
        const updatedSubtotal = calcSubtotal(updatedItems);
        const updatedTax = calcTax(updatedSubtotal);
        const updatedTotal = updatedSubtotal + updatedTax;
        
        const updatedCheckout = {
            ...checkout,
            checkout_line_items: updatedItems,
            subtotal: updatedSubtotal,
            tax: updatedTax,
            total: updatedTotal,
        };
    
        setCheckout(updatedCheckout);

        const savedItems: SavedItem[] = updatedCheckout.checkout_line_items.map(burger => ({
            burger_id: burger.burger_id,
            ingredient_list: burger.ingredient_list
                .filter(ing => !burger.removed_ingredients.some(removed => removed.ingredient_id === ing.ingredient_id))
                .map(ing => ing.ingredient_id)
        }));
    
        try {
            const postBody = {
                "user_token": updatedCheckout.user_token,
                "user_name": updatedCheckout.user_name,
                "checkout_data": savedItems
            }

            //console.log(postBody);

            const response = await fetch("http://localhost:8080/api/checkout/save-order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "user_token": "34n1r#9tokeng",
                },
                body: JSON.stringify(postBody)
            });
    
            if (!response.ok) {
                throw new Error("Failed to save updated checkout");
            }
    
            console.log("Checkout successfully updated");
        } catch (error) {
            console.error("Error saving updated checkout:", error);
        }
    }

    useEffect(() => {
        async function fetchCheckout() {
            try {
                const response = await fetch("http://localhost:8080/api/checkout/get-by-token", {
                method: "GET",
                headers: {
                    "user_token": "34n1r#9tokeng",
                },
                });

                if (!response.ok) {
                throw new Error("Failed to fetch checkout data");
                }

                let data: CheckoutData = await response.json();
                console.log("data: ");
                console.log(data);
                data.subtotal = calcSubtotal(data.checkout_line_items);
                data.tax = calcTax(data.subtotal);
                data.total = data.subtotal + data.tax;
                setCheckout(data);
                
            } catch (error) {
                console.error("Error:", error);
            }
        }

        fetchCheckout();
    }, []);

    
    const handleOverlayClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) {
            console.log("Overlay clicked, closing cart");
            onClose();
        }
    };

    const handleCloseClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        console.log("Close button clicked");
        onClose();
    };
    

    function calcBABTotal(babItem: CheckoutLineItem){
        let price = 0;
        babItem.ingredient_list.map(item => {
            price += item.price
        })
        return price;
    }

    function calcSubtotal(custOrder: CheckoutLineItem[]) {
        let subtotal = 0;
        custOrder?.map(item => {
            if(item.burger_id === 8) {
                let burgerCost = 0;
                item.ingredient_list.map(item => {
                    burgerCost += item.price;
                })
                subtotal += burgerCost;
            } else {
                subtotal += item.price;
            }
            
        });
        return subtotal;
    }

    function calcTax(subtotal: number) {
        const tax = subtotal * .08;
        return tax;
    }

    return (
        <>
            <div className="cart-overlay" onClick={handleOverlayClick}></div>
            <div className="shopping-cart">
                <div className="cart-header">
                    <h2>🛒 Your Cart</h2>
                    <button 
                        className="close-button" 
                        onClick={handleCloseClick} 
                        title="Close cart"
                        type="button"
                    >
                        ×
                    </button>
                </div>
                
                <div className="cart-content">
                    <form>
                        <input id="signInEmail" type="email" placeholder="Enter your email" />
                        <input id="signInPassword" type="password" placeholder="Enter your password" />
                        <input id="submitSignIn" type="submit" value="Sign In" />
                    </form>

                    <div className="headers">
                        <h3>Item</h3>
                        <h3>Price</h3>
                    </div>

            {checkout?.checkout_line_items.map((item, index) => (
            <div key={item.burger_id} style={{ marginBottom: "1rem" }}>
                <div className="order-item"> 
                    <p>{item.burger_name}</p>
                    <div className="shopping-cart-guide"></div>
                    {item.burger_id !== 8 && (
                        <p>Price: ${item.price.toFixed(2)}</p>
                    )}
                    {item.burger_id === 8 && (
                        <p>Price: ${calcBABTotal(item).toFixed(2)}</p>
                        
                    )}
                    <button onClick={() => removeItem(index)} data-id={index}>-</button>
                </div>

                {item.removed_ingredients.length > 0  && item.burger_id !== 8 && (
                <div>
                    <ul style={{ marginTop: 0 }}>
                    {item.removed_ingredients.map((ing) => (
                        <li key={ing.ingredient_id}>- {ing.ingredient_name}</li>
                    ))}
                    </ul>
                </div>
                )}

                {item.burger_id === 8 && (
                <div>
                    <ul style={{ marginTop: 0 }}>
                    {item.ingredient_list.map((ing) => (
                        <li key={ing.ingredient_id}>+ {ing.ingredient_name}</li>
                    ))}
                    </ul>
                </div>
                )}
            </div>
            ))}

                    <div className="total-section">
                        <h3>
                            <span>Sub-Total:</span>
                            <span>${checkout?.subtotal.toFixed(2)}</span>
                        </h3>
                        <h3>
                            <span>Tax:</span>
                            <span>${checkout?.tax.toFixed(2)}</span>
                        </h3>
                        <h3>
                            <span>Total:</span>
                            <span>${checkout?.total.toFixed(2)}</span>
                        </h3>
                    </div>

                    <button className="checkout-button">
                        🚀 Proceed to Checkout
                    </button>
                </div>
            </div>
        </>
    );
}

export default ShoppingCart;