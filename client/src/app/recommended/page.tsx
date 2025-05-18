"use client"

import "../../../styles/menu.css";

import Link from "next/link";
import PageTitle from "../../../components/Card/PageTitle";




function RecommendedItems() {

  return(
      <>
          <div className="recommended-items-page">
            <PageTitle title="Recommended Add-ons"/>
            <Link href="/recommended/checkout" ><button>Checkout</button></Link>
          </div>

      </>
  )
}

export default RecommendedItems