import { ChangeEvent, useState, useEffect } from "react";
import "../../styles/IngredientsMenu.css";

// interfaces for saving checkout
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

// interface for displaying menu items
interface IIngredient {
    id: number;
    name: string;
    price: number;
}

interface IMenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    category: 'Burgers' | 'Sides' | 'Drinks';
    image?: string;
    ingredients: number[];
}

interface ICheckedIngredients {
    ingredient_id: number;
    checked: boolean;
}

interface DisplayMenuItemProps {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    ingredients: number[];
    image?: string;
    onClose?: () => void;
}

function DisplayMenuItem(menuItem: DisplayMenuItemProps) {
    const [ingredientData, setIngredientData] = useState<IIngredient[]>([]);
    const [checkedIngredients, setCheckedIngredients] = useState<ICheckedIngredients[]>(
        menuItem.ingredients.map(id => ({ ingredient_id: id, checked: true }))
    );
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const ingredientPostBody = { ids: menuItem.ingredients };
                const response = await fetch("http://localhost:8080/api/ingredients/by-ids", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(ingredientPostBody),
                });
                const data: IIngredient[] = await response.json();
                setIngredientData(data);
            } catch (error) {
                console.log("Error fetching ingredients:", error);
            }
        };

        fetchIngredients();
    }, [menuItem.ingredients]);

    //get and store order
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

    const handleChange = (ingredientId: number) => (event: ChangeEvent<HTMLInputElement>) => {
        const newChecked = checkedIngredients.map(item => 
            item.ingredient_id === ingredientId 
                ? { ...item, checked: event.target.checked }
                : item
        );
        setCheckedIngredients(newChecked);
    };

    async function addItem(burgerId: number) {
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

            const removed_ingredients: Ingredient[] = formatIngredientData.filter(ingredient => {
                const match = checkedIngredients.find(ci => ci.ingredient_id === ingredient.ingredient_id);
                return match && !match.checked;
            });

            const newBurger: CheckoutLineItem = {
                burger_id: burgerData.id,
                price: burgerData.price,
                burger_name: burgerData.name,
                image_url: burgerData.image ?? "",
                removed_ingredients,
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

            // Close the modal after adding
            if (menuItem.onClose) {
                menuItem.onClose();
            }

        } catch (error) {
            console.log("Error fetching burger:", error);
        }
    }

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

    // Handle overlay click to close modal
    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget && menuItem.onClose) {
            menuItem.onClose();
        }
    };

    // Calculate removed ingredients and price adjustment
    const removedIngredients = ingredientData.filter(ingredient => {
        const match = checkedIngredients.find(ci => ci.ingredient_id === ingredient.id);
        return match && !match.checked;
    });

    const priceAdjustment = removedIngredients.reduce((total, ingredient) => total - ingredient.price, 0);

    return (
        <div className="ingredients-overlay" onClick={handleOverlayClick}>
            <div className="ingredients-menu">
                <div className="ingredients-header">
                    <div>
                        <h2>Customize Your Order</h2>
                        <div className="burger-name">{menuItem.name}</div>
                    </div>
                    <button className="ingredients-close-button" onClick={menuItem.onClose}>×</button>
                </div>

                <div className="ingredients-content">
                    <div className="ingredients-instructions">
                        <p>Toggle ingredients on/off to customize your {menuItem.name}. Removed ingredients will reduce the price.</p>
                    </div>

                    {ingredientData.length > 0 ? (
                        <div className="ingredients-list">
                            {ingredientData.map((ingredient) => {
                                const checkedItem = checkedIngredients.find(ci => ci.ingredient_id === ingredient.id);
                                const isChecked = checkedItem?.checked ?? true;
                                
                                return (
                                    <div key={ingredient.id} className={`ingredient-item ${!isChecked ? 'disabled' : ''}`}>
                                        <div className="ingredient-info">
                                            <div className="ingredient-name">{ingredient.name}</div>
                                            <div className={`ingredient-price ${ingredient.price > 0 ? 'extra-cost' : ''}`}>
                                                {ingredient.price > 0 ? `+$${ingredient.price.toFixed(2)}` : 'Included'}
                                            </div>
                                        </div>
                                        <label className="ingredient-toggle">
                                            <input
                                                type="checkbox"
                                                checked={isChecked}
                                                onChange={handleChange(ingredient.id)}
                                            />
                                            <span className="toggle-slider"></span>
                                        </label>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="ingredients-empty">
                            <h3>Loading ingredients...</h3>
                            <p>Please wait while we load the ingredient options.</p>
                        </div>
                    )}

                    {removedIngredients.length > 0 && (
                        <div className="ingredients-summary">
                            <h4>Removed Ingredients:</h4>
                            <ul className="removed-ingredients-list">
                                {removedIngredients.map(ingredient => (
                                    <li key={ingredient.id}>{ingredient.name}</li>
                                ))}
                            </ul>
                            {priceAdjustment !== 0 && (
                                <div className={`price-adjustment ${priceAdjustment > 0 ? 'positive' : 'negative'}`}>
                                    Price adjustment: {priceAdjustment > 0 ? '+' : ''}${priceAdjustment.toFixed(2)}
                                </div>
                            )}
                        </div>
                    )}

                    <div className="ingredients-actions">
                        <button className="cancel-btn" onClick={menuItem.onClose}>
                            Cancel
                        </button>
                        <button className="add-to-cart-btn" onClick={() => addItem(menuItem.id)}>
                            Add to Cart - ${(menuItem.price + priceAdjustment).toFixed(2)}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DisplayMenuItem;