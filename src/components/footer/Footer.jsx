import React from "react";
import Container from "./../Reusable/Container";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <section className="py-[90px] bg-gray-800">
      <Container>
        <div className="flex">
          <div className="w-2/6">
            <img className="w-[200px] pt-10" src={logo} alt="" />
          </div>
          <div className="w-1/6">
            <h3 className="text-white text-[30px] font-heading pb-4 font-semibold">
              Place
            </h3>
            <ul className="text-[#cbcbcbe6] text-[20px] flex flex-col gap-5">
              <li>Hum Hum</li>
              <li>Resorts</li>
              <li>Part</li>
              <li>Golf</li>
            </ul>
          </div>
          <div className="w-2/6">
            <h3 className="text-white text-[30px] font-heading pb-4 font-semibold">
              Sylhet best restaurant
            </h3>
            <ul className="text-[#cbcbcbe6] text-[20px] flex flex-col gap-5">
              <li>Grand Sultan Tea Resort & restaurant</li>
              <li>Kutum Bari Restaurant</li>
              <li>Shatkora Restaurant</li>
              <li>London Restaurant</li>
              <li>Agra Restaurant</li>
            </ul>
          </div>

          <div className="w-1/6">
            <h3 className="text-white text-[30px] font-heading pb-4 font-semibold">
              Others
            </h3>
            <ul className="text-[#cbcbcbe6] text-[20px] flex flex-col gap-5">
              <li>Contact</li>
              <li>Cars Book</li>
              <li>Bike Book</li>
              <li>Jip Book</li>
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Footer;
