
import { ChangeEvent, useState, useEffect } from "react";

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

function DisplayMenuItem(menuItem: {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    ingredients: number[];
    image?: string;
}) {
    const [ingredientNames, setIngredientNames] = useState<string[]>([]);
    const [checkedIngredients, setCheckedIngredients] = useState<ICheckedIngredients[]>(
        menuItem.ingredients.map(id => ({ ingredient_id: id, checked: true }))
    );
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);

    useEffect(() => {
        const fetchIngredients = async () => {
            try {
                const names: string[] = [];
                for (const ingredientId of menuItem.ingredients) {
                    const response = await fetch(
                        "http://localhost:8080/api/ingredients/" + ingredientId
                    );
                    const data: IIngredient = await response.json();
                    names.push(data.name);
                }
                setIngredientNames(names);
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

    const handleChange = (index: number) => (event: ChangeEvent<HTMLInputElement>) => {
        const newChecked = [...checkedIngredients];
        newChecked[index].checked = event.target.checked;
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

    return (
        <>
            <h2>{menuItem.name}</h2>
            <div>
                {menuItem.ingredients.map((ingredient, index) => (
                    <div key={ingredient}>
                        <input
                            type="checkbox"
                            id={ingredient.toString()}
                            checked={checkedIngredients[index]?.checked}
                            onChange={handleChange(index)}
                        />
                        <label htmlFor={ingredient.toString()}>
                            {ingredientNames[index]}
                        </label>
                    </div>
                ))}
            </div>
            {menuItem.image && <img src={menuItem.image} alt={menuItem.name} />}
            <p>{menuItem.description}</p>
            <button onClick={() => addItem(menuItem.id)}>Add to Cart</button>
        </>
    );
}

export default DisplayMenuItem;