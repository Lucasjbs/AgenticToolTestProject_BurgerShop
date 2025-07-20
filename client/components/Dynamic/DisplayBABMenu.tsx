import { ChangeEvent, useState, useEffect } from "react";
import "../../styles/BuildABurger.css";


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

interface DisplayBABMenuProps {
    onClose?: () => void;
}

function DisplayBABMenu({ onClose }: DisplayBABMenuProps) {
    const [ingredientData, setingredientData] = useState<IIngredient[]>([]);
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);
    const [checkedIngredients, setCheckedIngredients] = useState<ICheckedIngredients[]>([]);

    // get all ingredients in the database
    useEffect(() => {
        const fetchIngredients = async () => {
            const ingredientList: IIngredient[] = [];
            let acc = 1;
            let response;

            try {
                do {
                    response = await fetch(`http://localhost:8080/api/ingredients/${acc}`);

                    if (!response.ok) break;

                    const data: IIngredient = await response.json();
                    ingredientList.push(data);
                    
                    acc++;
                } while (true);

            } catch (error) {
                console.log("Error fetching ingredients:", error);
            }

            setingredientData(ingredientList);
        };

        fetchIngredients();
    }, []);

    useEffect(() => {
        function initialIngredientStatus() {
            const checked = ingredientData.map(item => ({ ingredient_id: item.id, checked: false }))
            setCheckedIngredients(checked);
        }
        
        initialIngredientStatus()
    }, [ingredientData]);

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

    const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
        const newChecked = [...checkedIngredients];
        newChecked[index].checked = event.target.checked;
        setCheckedIngredients(newChecked);

        const BABIng = newChecked.filter(ing => ing.checked
        ).map(item => item.ingredient_id);
    };

    async function addItem() {
        try {
            const burgerResponse = await fetch(`http://localhost:8080/api/burgers/8`);
            const burgerData: IMenuItem = await burgerResponse.json();

            const selectedIngredients = checkedIngredients.filter(ing => ing.checked).map(item => item.ingredient_id);

            const ingredientPostBody = { ids: selectedIngredients}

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

            // Close the modal after adding
            if (onClose) {
                onClose();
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

    // Calculate total price
    const selectedIngredients = checkedIngredients.filter(ing => ing.checked);
    const totalPrice = selectedIngredients.reduce((total, checkedIng) => {
        const ingredient = ingredientData.find(ing => ing.id === checkedIng.ingredient_id);
        return total + (ingredient?.price || 0);
    }, 0);

    return (
        <div className="bab-container">
            <div className="bab-header">
                <h2>Build-A-Burger</h2>
                <p className="bab-subtitle">Create your perfect burger by selecting ingredients</p>
            </div>
            
            <div className="bab-content">
                <div className="bab-instructions">
                    <p>Select the ingredients you want to add to your custom burger. Each ingredient will be added to your total price.</p>
                </div>

                <div className="bab-ingredients-grid">
                    {ingredientData.map((ingredient, index) => (
                        <div key={ingredient.id} className={`bab-ingredient-card ${checkedIngredients[index]?.checked ? 'selected' : ''}`}>
                            <div className="bab-ingredient-info">
                                <h3 className="bab-ingredient-name">{ingredient.name}</h3>
                                <p className="bab-ingredient-price">
                                    {ingredient.price > 0 ? `+$${ingredient.price.toFixed(2)}` : 'Free'}
                                </p>
                            </div>
                            <label className="bab-ingredient-toggle">
                                <input
                                    type="checkbox"
                                    id={`ingredient-${ingredient.id}`}
                                    checked={checkedIngredients[index]?.checked ?? false}
                                    onChange={handleChange(index)}
                                />
                                <span className="bab-toggle-slider"></span>
                            </label>
                        </div>
                    ))}
                </div>

                {selectedIngredients.length > 0 && (
                    <div className="bab-summary">
                        <h4>Selected Ingredients ({selectedIngredients.length}):</h4>
                        <div className="bab-selected-list">
                            {selectedIngredients.map(checkedIng => {
                                const ingredient = ingredientData.find(ing => ing.id === checkedIng.ingredient_id);
                                return ingredient ? (
                                    <span key={ingredient.id} className="bab-selected-item">
                                        {ingredient.name}
                                    </span>
                                ) : null;
                            })}
                        </div>
                        <div className="bab-total-price">
                            Total: ${totalPrice.toFixed(2)}
                        </div>
                    </div>
                )}

                <div className="bab-actions">
                    <button className="bab-cancel-btn" onClick={onClose}>
                        Cancel
                    </button>
                    <button 
                        className="bab-add-btn" 
                        onClick={addItem}
                        disabled={selectedIngredients.length === 0}
                    >
                        Add to Cart - ${totalPrice.toFixed(2)}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DisplayBABMenu;