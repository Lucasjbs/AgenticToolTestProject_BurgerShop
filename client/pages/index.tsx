import Head from "next/head";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";


import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Menu from "./Menu";
import About from "./About";

const HomePage: React.FC = () => {

  return (
    <div className="burger-shop-home">
      <Head>
        <title>The Burger Shop - Home</title>
        <meta name="description" content="Delicious burgers and more" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Header />

      <Home />
      
      <Footer />
    </div>
  );
};

export default HomePage;