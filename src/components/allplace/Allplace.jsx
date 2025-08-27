import React from 'react'
import Placecard from './../Reusable/Placecard';
import Container from './../Reusable/Container';
import card2 from '../../assets/img5.jpg'
import card3 from '../../assets/img4.jpg'
import card4 from '../../assets/img3.jpg'
import card5 from '../../assets/img2.jpg'

const Allplace = () => {
  return (
    <section className='py-[90px]'>
        <Container>
          <div className='flex justify-center pb-10'>
            <h2 className='text-[50px] w-[800px] text-[#57328b] text-center font-heading leading-15 font-semibold'>Let's take a look at our beautiful country, Bangladesh.</h2>
          </div>
            <div className='flex gap-x-[110px] gap-y-[30px] flex-wrap justify-center'>
              <Placecard src={card3} btntext="Visit Now" heading="Darjeeling" pera=" Lorem ipsum dolor sit,consectetur adipisicing elit. Eveniet, quisquam."/>
              <Placecard src={card2} btntext="Visit Now" heading="Shamsernagar Golf" pera=" Lorem ipsum dolor sit,consectetur adipisicing elit. Eveniet, quisquam."/>
              <Placecard src={card4} btntext="Visit Now" heading="Sreemangol" pera=" Lorem ipsum dolor sit,consectetur adipisicing elit. Eveniet, quisquam."/>
              <Placecard src={card2} btntext="Visit Now" heading="Horinchara Golf" pera=" Lorem ipsum dolor sit,consectetur adipisicing elit. Eveniet, quisquam."/>
              <Placecard src={card5} btntext="Visit Now" heading="GrandSultan" pera=" Lorem ipsum dolor sit,consectetur adipisicing elit. Eveniet, quisquam."/>
            </div>
        </Container>
       
    </section>
  )
}

export default Allplace