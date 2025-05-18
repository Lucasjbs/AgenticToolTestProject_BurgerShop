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
            
            <DisplayMenu />
          </div>

      </>
  )
}

export default Menu