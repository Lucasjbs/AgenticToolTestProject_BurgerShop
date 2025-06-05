"use client"

import "../../../../../styles/menu.css"; //make css page for complete order page


import PageTitle from "../../../../../components/Card/PageTitle";




function OrderCompleted() {

  return(
      <>
          <div className="complete-page">
            <PageTitle title="Order Received"/>
            
          </div>
      </>
  )
}

export default OrderCompleted