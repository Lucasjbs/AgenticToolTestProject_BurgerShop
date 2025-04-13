// app/menu/page.tsx
"use client"
import { useState } from 'react';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'Burgers' | 'Sides' | 'Drinks';
  image?: string;
}

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<MenuItem['category']>('Burgers');

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Classic Cheeseburger',
      price: 12.99,
      description: 'Juicy beef patty with melted cheddar, lettuce, and special sauce',
      category: 'Burgers',
      image: '/images/classic-cheeseburger.jpg',
    },
    {
      id: 2,
      name: 'BBQ Bacon Burger',
      price: 14.99,
      description: 'Smoky BBQ sauce, crispy bacon, and caramelized onions',
      category: 'Burgers',
      image: '/images/bbq-bacon-burger.jpg',
    },
    {
      id: 3,
      name: 'Crispy Fries',
      price: 4.99,
      description: 'Golden crispy fries with sea salt',
      category: 'Sides',
    },
    {
      id: 4,
      name: 'Milkshake',
      price: 5.99,
      description: 'Creamy vanilla milkshake',
      category: 'Drinks',
    },
    // Add more items as needed
  ];

  const categories: MenuItem['category'][] = ['Burgers', 'Sides', 'Drinks'];

  const filteredItems = menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">Burger Menu</h1>
        
        {/* Category Selector */}
        <div className="flex justify-center mb-8 space-x-4">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full ${
                selectedCategory === category
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              } transition-colors duration-200`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
            >
              {item.image && (
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                  <span className="text-lg font-bold text-amber-600">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <button className="w-full bg-amber-600 text-white py-2 rounded-md hover:bg-amber-700 transition-colors duration-200">
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}