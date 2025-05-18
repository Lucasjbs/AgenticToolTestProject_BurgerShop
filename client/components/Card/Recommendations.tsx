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

    // get and store list of burgers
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

    
    
    // get and store checkout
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
            const threeItems = [...sidesList].sort(() => .5 - Math.random()).slice(0,3);
            setSideItems(threeItems);
            console.log(threeItems);
        }
        
        fetchSides();
    }, [menuItems]);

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

    return(
        <>
            <ul>
            {sideItems.map(items => (
                <li key={items.id}>
                    <h3 id={items.id.toString()} >{items.name}</h3>
                    <button className={`menu-add-button ${recentlyAdded.includes(items.id) ? 'added' : ''}`} 
                            data-id={items.id} 
                            onClick={() => addItem(items.id)} >
                    {recentlyAdded.includes(items.id) ? '✓' : '+'}
                    </button>
                </li>
            ))}
            </ul>
        </>
    );
}

export default Recommendations