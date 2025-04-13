// app/menu/page.tsx
"use client"

import "../../../styles/menu.css";

import PageTitle from "../../../components/Card/PageTitle";
import DisplayMenu from "../../../components/Dynamic/DisplayMenu";

interface MenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  category: 'Burgers' | 'Sides' | 'Drinks';
  image?: string;
}


function Menu() {

  let foodMenu = [    ["Fillet Steak Burger", "Featured Items", "9.99"],
                      ["Sunny-Side Burger", "Featured Items", "9.99"],
                      ["Fillet Steak Burger", "Specials", "9.99"],
                      ["Sunny-Side Burger", "Specials", "9.99"],
                      ["Classic Cheeseburger", "Classics", "9.99"],
                      ["Classic Hamburger", "Classics", "9.99"] ];

  return(
      <>
          <div className="menu-page">
              <PageTitle title="Menu"/>

              <DisplayMenu itemsList={foodMenu}/>
          </div>

      </>
  )
}

export default Menu