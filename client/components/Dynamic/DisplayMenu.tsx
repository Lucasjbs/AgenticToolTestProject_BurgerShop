import React, { useState, useEffect } from "react";
import DisplayMenuItem from "./DisplayMenuItem";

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

// interface for displaying menu
interface IMenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    category: 'Burgers' | 'Sides' | 'Drinks';
    image?: string;
    ingredients: number[];
}

const DisplayMenu: React.FC = () => {
    //use states
    const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
    const [clickedItem, setClickedItem] = useState<IMenuItem | undefined>();
    const [showMenuItemOverlay, setMenuItemOverlay] = useState(false);
    const [checkout, setCheckout] = useState<CheckoutData | null>(null);

    const closeMenuItemOverlay = (event: React.MouseEvent) => {
        setMenuItemOverlay(false);
    };

    //populate menu
    const displayMenuItem = (event: React.MouseEvent<HTMLAnchorElement>) => {

        const itemID = Number(event.currentTarget.id);
        const foundItem = menuItems.find(i => i.id === itemID);
        if (foundItem) {
            setClickedItem(foundItem);
            setMenuItemOverlay(true);
        }

    };

    // populate menu usestate array from api
    useEffect(() => {
        const fetchBurgers = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/burgers');
                const data: IMenuItem[] = await response.json();
                setMenuItems(data);
            } catch (error) {
                console.log('Error fetching items:', error);
            }
        };

        fetchBurgers();
    }, []);

    // Group items by category
    const categorizedMenu = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {} as Record<IMenuItem['category'], IMenuItem[]>);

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
        <div>
            {Object.entries(categorizedMenu).map(([category, items]) => (
                <div key={category} className="menu-category">
                    <h2>{category}</h2>
                    <hr />
                    {items.map((item) => (
                        <div key={item.id} className="menu-item">
                            <a id={item.id.toString()} onClick={displayMenuItem}>
                                {item.name}
                            </a>
                            <hr className="menu-item-guide" />
                            <p>${item.price}</p>
                            <button className="menu-add-button" data-id={item.id} onClick={() => addItem(item.id)}>+ Add</button>
                        </div>
                    ))}
                </div>
            ))}

            {showMenuItemOverlay && clickedItem &&
                <div className="menu-item-overlay" onClick={closeMenuItemOverlay}>
                    <div className="menu-item-popup" onClick={(e) => e.stopPropagation()}>
                        <DisplayMenuItem
                            id={clickedItem.id}
                            name={clickedItem.name}
                            price={clickedItem.price}
                            category={clickedItem.category}
                            description={clickedItem.description}
                            ingredients={clickedItem.ingredients}
                            image={clickedItem?.image}
                        />
                        <button onClick={closeMenuItemOverlay}>Close</button>
                    </div>
                </div>
            }
        </div>
    );
};

export default DisplayMenu;