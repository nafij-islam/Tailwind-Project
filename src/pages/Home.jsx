import React from 'react'
import Navber from './../components/menu/Navber';
import Banner from './../components/banner/Banner';
import Place from './../components/place/Place';
import Allplace from './../components/allplace/Allplace';
import Footer from './../components/footer/Footer';
import Copyright from './../components/copyright/Copyright';
import Best from './../components/best/Best';
import Contact from './../components/contact/Contact';


const Home = () => {
  return (
    <>
     <Navber/>
     <Banner/>
     <Place/>
     <Best/>
     <Allplace/>
     <Contact/>
     <Footer/>
     <Copyright/>
    </>
  )
}

export default Home