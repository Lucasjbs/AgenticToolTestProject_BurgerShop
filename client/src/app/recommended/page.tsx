"use client" 

import React, { useState, useEffect } from "react";

interface Ingredient {
  ingredient_id: number;
  ingredient_name: string;
  price: number;
}

interface RecommendedItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url?: string;
}

function Recommendations() {
    const [recommendedItems, setRecommendedItems] = useState<RecommendedItem[]>([]);
    const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Mock recommended items - replace with actual API call
        const mockRecommendedItems: RecommendedItem[] = [
            {
                id: 1,
                name: "Extra Cheese",
                price: 1.50,
                description: "Premium melted cheese blend",
                image_url: "/cheese.jpg"
            },
            {
                id: 2,
                name: "Crispy Bacon",
                price: 2.00,
                description: "Crispy strips of premium bacon",
                image_url: "/bacon.jpg"
            },
            {
                id: 3,
                name: "Avocado Slices",
                price: 2.50,
                description: "Fresh avocado slices",
                image_url: "/avocado.jpg"
            },
            {
                id: 4,
                name: "Onion Rings",
                price: 3.00,
                description: "Crispy golden onion rings",
                image_url: "/onion-rings.jpg"
            },
            {
                id: 5,
                name: "Spicy Jalapeños",
                price: 1.00,
                description: "Fresh jalapeño peppers",
                image_url: "/jalapenos.jpg"
            },
            {
                id: 6,
                name: "Mushrooms",
                price: 1.75,
                description: "Sautéed mushrooms",
                image_url: "/mushrooms.jpg"
            }
        ];

        setTimeout(() => {
            setRecommendedItems(mockRecommendedItems);
            setIsLoading(false);
        }, 500);
    }, []);

    const handleItemToggle = (itemId: number) => {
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

    const addSelectedItemsToCart = async () => {
        if (selectedItems.size === 0) {
            alert("Please select at least one add-on item!");
            return;
        }

        try {
            // Get selected items
            const itemsToAdd = recommendedItems.filter(item => selectedItems.has(item.id));
            
            // Here you would typically make an API call to add items to cart
            // For now, we'll just show the selected items
            console.log("Adding items to cart:", itemsToAdd);
            
            // Mock API call to add items to cart
            const addOnData = {
                user_token: "34n1r#9tokeng",
                add_on_items: itemsToAdd.map(item => ({
                    ingredient_id: item.id,
                    ingredient_name: item.name,
                    price: item.price
                }))
            };

            // Replace with actual API endpoint
            const response = await fetch("http://localhost:8080/api/checkout/add-items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "user_token": "34n1r#9tokeng",
                },
                body: JSON.stringify(addOnData)
            });

            if (!response.ok) {
                throw new Error("Failed to add items to cart");
            }

            console.log("Items successfully added to cart");
            
            // Clear selections
            setSelectedItems(new Set());
            
            // Show success message
            alert("Add-on items successfully added to your cart!");
            
        } catch (error) {
            console.error("Error adding items to cart:", error);
            alert("Failed to add items to cart. Please try again.");
        }
    };

    if (isLoading) {
        return <div className="loading">Loading recommendations...</div>;
    }

    return (
        <div className="recommendations-container">
            <div className="recommendations-grid">
                {recommendedItems.map(item => (
                    <div 
                        key={item.id} 
                        className={`recommendation-card ${selectedItems.has(item.id) ? 'selected' : ''}`}
                        onClick={() => handleItemToggle(item.id)}
                    >
                        <div className="recommendation-image">
                            <img 
                                src={item.image_url || '/images/default-item.jpg'} 
                                alt={item.name}
                                onError={(e) => {
                                    e.currentTarget.src = '/images/default-item.jpg';
                                }}
                            />
                        </div>
                        <div className="recommendation-info">
                            <h3>{item.name}</h3>
                            <p className="description">{item.description}</p>
                            <p className="price">${item.price.toFixed(2)}</p>
                            <div className="selection-indicator">
                                {selectedItems.has(item.id) ? '✓ Selected' : 'Click to add'}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedItems.size > 0 && (
                <div className="selected-items-summary">
                    <h3>Selected Add-ons:</h3>
                    <ul>
                        {Array.from(selectedItems).map(itemId => {
                            const item = recommendedItems.find(i => i.id === itemId);
                            return item ? (
                                <li key={itemId}>
                                    {item.name} - ${item.price.toFixed(2)}
                                </li>
                            ) : null;
                        })}
                    </ul>
                    <p className="total">
                        Total: ${Array.from(selectedItems).reduce((total, itemId) => {
                            const item = recommendedItems.find(i => i.id === itemId);
                            return total + (item ? item.price : 0);
                        }, 0).toFixed(2)}
                    </p>
                </div>
            )}

            <div className="recommendations-actions">
                <button 
                    className="add-to-cart-btn"
                    onClick={addSelectedItemsToCart}
                    disabled={selectedItems.size === 0}
                >
                    Add Selected Items to Cart ({selectedItems.size})
                </button>
            </div>
        </div>
    );
}

export default Recommendations;