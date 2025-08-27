import React from 'react'
import Container from './../Reusable/Container';

const Copyright = () => {
  return (
    <section className='py-[20px]'>
        <Container>
            <div className='flex'>
                <div className='w-2/6'>
                    <h3 className='text-[20px] font-heading'>Copyright @ 2025 Sylhet</h3>
                </div>
                <div className='w-2/6'>
                   <h4 className='text-[20px] font-heading text-center'>+8801633003462</h4>
                </div>
                <div className='w-2/6'>
                   <h4 className='text-[20px] font-heading text-end'>sahariannafis70@gmail.com</h4>
                </div>
            </div>
        </Container>
    </section>
  )
}

export default Copyright