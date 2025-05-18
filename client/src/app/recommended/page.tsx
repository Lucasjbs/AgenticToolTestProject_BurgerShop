"use client"

import "../../../styles/menu.css"; // make css for recommended apps page

import Link from "next/link";
import PageTitle from "../../../components/Card/PageTitle";
import Recommendations from "../../../components/Card/Recommendations";




function RecommendedItems() {

  return(
      <>
          <div className="recommended-items-page">
            <PageTitle title="Recommended Add-ons"/>
            <div className="recommended-items">
              <Recommendations />
            </div>
            <Link href="/recommended/checkout" ><button>Checkout</button></Link>
          </div>

      </>
  )
}

export default RecommendedItems