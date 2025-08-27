import React from 'react'
import Container from './../Reusable/Container';
import place1 from '../../assets/place1.png'
import place2 from '../../assets/place2.png'
import place3 from '../../assets/place3.png'
import place4 from '../../assets/place4.png'


const Place = () => {

  return (
    <section className='py-[90px]'>
        <Container>
            <div>
                <h2 className='text-[50px] font-sans font-bold text-sky-500 pb-15 text-center'>Top Places to Visit in Sylhet</h2>
            </div>

            

            <div className='flex justify-between flex-wrap bg-[#d9eff7] rounded-[10px] p-5'>
               
                <img className='w-70' src={place1} alt="" />
                <img className='w-70' src={place2} alt="" />
                <img className='w-70' src={place3} alt="" />
                <img className='w-70' src={place4} alt="" />
            </div>

        </Container>
    </section>
  )
}

export default Place