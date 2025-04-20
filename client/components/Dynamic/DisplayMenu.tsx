import React, { useState, useEffect } from "react";

interface MenuItem {
    id: number;
    name: string;
    price: number;
    description: string;
    category: 'Burgers' | 'Sides' | 'Drinks';
    image?: string;
}

const DisplayMenu: React.FC = () => {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

    useEffect(() => {
        const fetchBurgers = async () => {
            try {
                const response = await fetch('http://localhost:8080/api/burgers');
                const data: MenuItem[] = await response.json();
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
    }, {} as Record<MenuItem['category'], MenuItem[]>);

    return (
        <div>
            {Object.entries(categorizedMenu).map(([category, items]) => (
                <div key={category} className="menu-category">
                    <h2>{category}</h2>
                    <hr />
                    {items.map((item) => (
                        <div key={item.id} className="menu-item">
                            <a>{item.name}</a>
                            <hr className="menu-item-guide" />
                            <p>${item.price}</p>
                            <button className="menu-add-button">+ Add</button>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default DisplayMenu;