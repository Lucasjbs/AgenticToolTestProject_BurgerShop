import React, { useState, useEffect } from "react";
import DisplayMenuItem from "./DisplayMenuItem";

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
    const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);
    const [clickedItem, setClickedItem] = useState<IMenuItem | undefined>();
    const [showMenuItemOverlay, setMenuItemOverlay] = useState(false);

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

    // Group items by category
    const categorizedMenu = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {} as Record<IMenuItem['category'], IMenuItem[]>);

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
                            <button className="menu-add-button">+ Add</button>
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
                        <button>Add to Cart</button>
                    </div>
                </div>
            }
        </div>
    );
};

export default DisplayMenu;