"use client"

import Head from "next/head";
import Header from "../../components/Layout/Header";
import Footer from "../../components/Layout/Footer";
import StoreMap from "../../components/Dynamic/StoreMap";
import UserRating from "../../components/Dynamic/UserRating";
import NewsletterForm from "../../components/Forms/NewsletterForm";
import SocialMedia from "../../components/Card/SocialMedia";
import ImageSlider from "../../components/Dynamic/ImageSlider";

import MenuPage from "./menu/page";
import Review from "../../components/Card/Review";
import DisplayMenu from "../../components/Dynamic/DisplayMenu";
import TopSellers from "../../components/Card/TopSellers";



import "../../styles/home.css";

const HomePage: React.FC = () => {

  return (
    <>
    <div className="home-page">
        <section className="hero-section">
            <TopSellers />
            <ImageSlider />
        </section>

        <StoreMap />

        <section className="rate-news-section">
            <UserRating />
            <NewsletterForm />
        </section>

        <SocialMedia />
        
    </div>
</>
  );
};

export default HomePage;