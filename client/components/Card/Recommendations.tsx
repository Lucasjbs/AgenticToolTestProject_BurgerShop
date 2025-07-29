import { useEffect, useState } from "react";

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

interface IMenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'Burgers' | 'sides' | 'Drinks';
  image?: string;
  ingredients: number[];
}

function Recommendations() {
    const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
    const [sideItems, setSideItems] = useState<IMenuItem[]>([]);
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);
    const [recentlyAdded, setRecentlyAdded] = useState<number[]>([]);
    const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());


    useEffect(() => {
        const fetchBurgers = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/burgers');
                const data: IMenuItem[] = await response.json();
                setMenuItems(data);
                console.log(data);
            } catch (error) {
                console.log('Error fetching items:', error);
            }
        };

        fetchBurgers();
    }, []);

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

                const data: CheckoutData = await response.json();
                setCheckout(data);
            } catch (error) {
                console.error("Error:", error);
            }
        }

        fetchCheckout();
    }, []);

    // reduce menu to sides
    useEffect(() => {
        function fetchSides() {
            const sidesList = menuItems.filter(menuItem => menuItem.category === 'sides').map(menuItem => menuItem);
            const threeItems = [...sidesList].sort(() => .5 - Math.random()).slice(0, 3);
            setSideItems(threeItems);
            console.log(threeItems);
        }

        fetchSides();
    }, [menuItems]);

    const toggleSelection = (itemId: number) => {
        setSelectedItems(prev => {
            const newSet = new Set(prev);
            if (newSet.has(itemId)) {
                newSet.delete(itemId);
            } else {
                newSet.add(itemId);
            }
            return newSet;
        });
    };

    async function addItem(burgerId: number) {
        setRecentlyAdded(prev => [...prev, burgerId]);

        setTimeout(() => {
            setRecentlyAdded(prev => prev.filter(id => id !== burgerId));
        }, 1500);

        try {
            const burgerResponse = await fetch(`http://localhost:8080/api/burgers/${burgerId}`);
            const burgerData: IMenuItem = await burgerResponse.json();

            const ingredientPostBody = { ids: burgerData.ingredients };

            const ingredientResponse = await fetch("http://localhost:8080/api/ingredients/by-ids", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(ingredientPostBody),
            });
            const ingredientData: Ingredient[] = await ingredientResponse.json();
            const formatIngredientData: Ingredient[] = ingredientData.map((ingredient: any) => ({
                ingredient_id: ingredient.id,
                ingredient_name: ingredient.name,
                price: ingredient.price
            }));

            const newBurger: CheckoutLineItem = {
                burger_id: burgerData.id,
                price: burgerData.price,
                burger_name: burgerData.name,
                image_url: burgerData.image ?? "",
                removed_ingredients: [],
                ingredient_list: formatIngredientData,
            };

            setCheckout((prevCheckout) => {
                if (!prevCheckout) return prevCheckout;

                const updatedCheckout = {
                    ...prevCheckout,
                    checkout_line_items: [...prevCheckout.checkout_line_items, newBurger],
                };

                saveCheckout(updatedCheckout);
                return updatedCheckout;
            });

        } catch (error) {
            console.log("Error fetching burger:", error);
        }
    }

    const addSelectedItems = async () => {
        for (const itemId of selectedItems) {
            await addItem(itemId);
        }
        setSelectedItems(new Set()); 
    };

    async function saveCheckout(updatedCheckout: CheckoutData) {
        const savedItems: SavedItem[] = updatedCheckout.checkout_line_items.map(burger => ({
            burger_id: burger.burger_id,
            ingredient_list: burger.ingredient_list
                .filter(ing => !burger.removed_ingredients.some(removed => removed.ingredient_id === ing.ingredient_id))
                .map(ing => ing.ingredient_id)
        }));

        const checkoutPostBody = {
            user_token: updatedCheckout.user_token,
            user_name: updatedCheckout.user_name,
            checkout_data: savedItems,
        };

        try {
            const response = await fetch("http://localhost:8080/api/checkout/save-order", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "user_token": "34n1r#9tokeng",
                },
                body: JSON.stringify(checkoutPostBody),
            });

            if (!response.ok) {
                throw new Error("Failed to save updated checkout");
            }

            console.log("Checkout successfully updated");
        } catch (error) {
            console.error("Error saving updated checkout:", error);
        }
    }

    return (
        <div className="recommendations-container">
            <div className="recommendations-grid">
                {sideItems.map(item => (
                    <div 
                        key={item.id}
                        className={`recommendation-card ${selectedItems.has(item.id) ? 'selected' : ''}`}
                        onClick={() => toggleSelection(item.id)}
                    >
                        <div className="recommendation-image">
                            <img 
                                src={item.image || '/api/placeholder/300/200'} 
                                alt={item.name}
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.src = '/api/placeholder/300/200';
                                }}
                            />
                        </div>
                        <div className="recommendation-info">
                            <h3>{item.name}</h3>
                            <p className="description">{item.description}</p>
                            <div className="price">${item.price.toFixed(2)}</div>
                            <div className="selection-indicator">
                                {selectedItems.has(item.id) ? (
                                    <>
                                        <span>✓</span>
                                        <span>Selected</span>
                                    </>
                                ) : (
                                    <>
                                        <span>+</span>
                                        <span>Add to Order</span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedItems.size > 0 && (
                <div className="selected-items-summary">
                    <h3>Selected Add-ons ({selectedItems.size})</h3>
                    <ul>
                        {Array.from(selectedItems).map(itemId => {
                            const item = sideItems.find(s => s.id === itemId);
                            return item ? (
                                <li key={itemId}>
                                    <span>{item.name}</span>
                                    <span>${item.price.toFixed(2)}</span>
                                </li>
                            ) : null;
                        })}
                    </ul>
                    <div className="total">
                        <span>Total Add-ons:</span>
                        <span>
                            ${Array.from(selectedItems)
                                .reduce((total, itemId) => {
                                    const item = sideItems.find(s => s.id === itemId);
                                    return total + (item ? item.price : 0);
                                }, 0)
                                .toFixed(2)}
                        </span>
                    </div>
                </div>
            )}

            {selectedItems.size > 0 && (
                <div className="recommendations-actions">
                    <button 
                        className="add-to-cart-btn"
                        onClick={addSelectedItems}
                        disabled={recentlyAdded.length > 0}
                    >
                        {recentlyAdded.length > 0 ? 'Adding...' : `Add ${selectedItems.size} Item${selectedItems.size > 1 ? 's' : ''} to Cart`}
                    </button>
                </div>
            )}
        </div>
    );
}

export default Recommendations;