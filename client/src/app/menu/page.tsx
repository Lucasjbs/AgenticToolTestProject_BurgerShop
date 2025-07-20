"use client"

import "../../../styles/menu.css";


import PageTitle from "../../../components/Card/PageTitle";
import DisplayMenu from "../../../components/Dynamic/DisplayMenu";
import BuildABurger from "../../../components/Card/BuildABurger";




function Menu() {

  return(
      <>
          <div className="menu-page">
            <PageTitle title="Today's Offerings"/>
            <BuildABurger imageSrc="/baburg.jpg"
                          imageAlt="Build your own burger"
                          buttonLabel="Build-A-Burger"
                          pageDescription="The perfect burger starts with a well-seasoned, perfectly grilled patty, sizzling with flavor and nestled between a soft, toasted bun. Whether topped with melted cheese, crisp lettuce, fresh tomatoes, or a dollop of tangy sauce, every bite is a mouthwatering explosion of taste and texture. From classic cheeseburgers to gourmet creations loaded with bacon, caramelized onions, or spicy jalapeños, there's a burger for every craving. Pair it with crispy fries and a cold drink, and you've got the ultimate comfort meal that never goes out of style."
            />
            
            {/* Chef Recommendations Section */}
            <div className="chef-recommendation">
              <h2>Chef's Recommendations</h2>
              <div className="chef-recommendation-items">
                <div className="chef-recommendation-item">
                  <img src="/burger1.png" alt="Chef's Special Burger" />
                  <div className="chef-recommendation-content">
                    <h3>Truffle Bacon Deluxe</h3>
                    <p>$18.99</p>
                    <button className="chef-recommendation-add-button">Add to Cart</button>
                  </div>
                </div>
                <div className="chef-recommendation-item">
                  <img src="burger2.png" alt="Gourmet BBQ Burger" />
                  <div className="chef-recommendation-content">
                    <h3>Smoky BBQ Supreme</h3>
                    <p>$16.99</p>
                    <button className="chef-recommendation-add-button">Add to Cart</button>
                  </div>
                </div>
                <div className="chef-recommendation-item">
                  <img src="burger3.png" alt="Spicy Jalapeño Burger" />
                  <div className="chef-recommendation-content">
                    <h3>Fire Jalapeño Stack</h3>
                    <p>$15.99</p>
                    <button className="chef-recommendation-add-button">Add to Cart</button>
                  </div>
                </div>
              </div>
            </div>

            <DisplayMenu />
          </div>

      </>
  )
}

export default Menu