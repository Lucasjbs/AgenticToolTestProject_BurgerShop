import React, { useState, useEffect } from "react";
import DisplayMenuItem from "./DisplayMenuItem";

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
  category: string;
  image?: string;
  ingredients: number[];
}

const DisplayMenu: React.FC = () => {

  const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
  const [clickedItem, setClickedItem] = useState<IMenuItem | undefined>();
  const [showMenuItemOverlay, setMenuItemOverlay] = useState(false);
  const [checkout, setCheckout] = useState<CheckoutData | null>(null);
  const [recentlyAdded, setRecentlyAdded] = useState<number[]>([]); // Fixed: Moved state here

  const closeMenuItemOverlay = (event: React.MouseEvent) => {
    setMenuItemOverlay(false);
  };


  const displayMenuItem = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const itemID = Number(event.currentTarget.id);
    const foundItem = menuItems.find(i => i.id === itemID);
    if (foundItem) {
      setClickedItem(foundItem);
      setMenuItemOverlay(true);
    }
  };

  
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


  const categorizedMenu = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      if (item.category !== "empty") {
        acc[item.category] = [];
      }
    }
    
    if (item.category !== "empty") {
      acc[item.category].push(item);
    }
    return acc;
  }, {} as Record<IMenuItem['category'], IMenuItem[]>);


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

  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Menu</h1>
      <p className="menu-subtitle">Fresh, delicious and made just for you</p>
      
      {Object.entries(categorizedMenu).map(([category, items]) => (
        <div key={category} className="menu-category">
          <h2>{category}</h2>
          <hr />
          <div className="menu-items-container">
            {items.map((item) => (
              <div key={item.id} className="menu-item">
                <a id={item.id.toString()} onClick={displayMenuItem}>
                  {item.name}
                </a>
                <hr className="menu-item-guide" />
                <p>${item.price.toFixed(2)}</p>
                <button 
                  className={`menu-add-button ${recentlyAdded.includes(item.id) ? 'added' : ''}`} 
                  data-id={item.id} 
                  onClick={() => addItem(item.id)}
                >
                  {recentlyAdded.includes(item.id) ? '✓' : '+'}
                </button>
              </div>
            ))}
          </div>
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
            <button className="close-button" onClick={closeMenuItemOverlay}>×</button>
          </div>
        </div>
      }
    </div>
  );
};

export default DisplayMenu;