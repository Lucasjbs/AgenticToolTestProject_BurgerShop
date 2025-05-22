"use client"

import "../../../styles/menu.css";


import PageTitle from "../../../components/Card/PageTitle";
import DisplayMenu from "../../../components/Dynamic/DisplayMenu";
import BuildABurger from "../../../components/Card/BuildABurger";




function Menu() {

  return(
      <>
          <div className="menu-page">
            <PageTitle title="Menu"/>
            <BuildABurger imageSrc="/baburg.jpg"
                          imageAlt="Build your own burger"
                          buttonLabel="Build-A-Burger"
                          pageDescription="The perfect burger starts with a well-seasoned, perfectly grilled patty, sizzling with flavor and nestled between a soft, toasted bun. Whether topped with melted cheese, crisp lettuce, fresh tomatoes, or a dollop of tangy sauce, every bite is a mouthwatering explosion of taste and texture. From classic cheeseburgers to gourmet creations loaded with bacon, caramelized onions, or spicy jalapeños, there’s a burger for every craving. Pair it with crispy fries and a cold drink, and you’ve got the ultimate comfort meal that never goes out of style."
            />
            <DisplayMenu />
          </div>

      </>
  )
}

export default Menu