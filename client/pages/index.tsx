import Head from "next/head";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import StoreMap from "@/components/Dynamic/StoreMap";
import UserRating from "@/components/Dynamic/UserRating";
import NewsletterForm from "@/components/Forms/NewsletterForm";
import SocialMedia from "@/components/Card/SocialMedia";
import ImageSlider from "@/components/Dynamic/ImageSlider";

import { HashRouter as Router, Routes, Route } from "react-router-dom";
import PropTypes from 'prop-types';

import Menu from "./Menu";
import Review from "@/components/Card/Review";
import DisplayMenu from "@/components/Dynamic/DisplayMenu";

const HomePage: React.FC = () => {

  return (
    <div className="burger-shop-home">
      <Head>
        <title>The Burger Shop - Home</title>
        <meta name="description" content="Delicious burgers and more" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <ImageSlider />
      <StoreMap />
      <UserRating />
      <NewsletterForm />
      <SocialMedia />
      
      <Footer />
    </div>
  );
};

export default HomePage;