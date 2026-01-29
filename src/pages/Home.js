import React from 'react'
import { Link } from "react-router-dom";
import BannerImage from '../assets/pizza.jpeg';
import "../styles/Home.css";


function Home() {
  return (
    <div className='home' style={{ backgroundImage: `url(${BannerImage})` }}>
      <div className='headerContainer' >
        <h1> FlavorFusion Pies </h1>
        <p> PIZZA TO FIT ANY TASTE</p>
        <Link to="/menu">
        <Link to="/menu"></Link>
        <button>ORDER NOW</button>
        </Link>
        </div> 
    </div>
  )
}

export default Home
