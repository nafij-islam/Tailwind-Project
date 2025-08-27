import React from "react";
import Container from "./../Reusable/Container";
import Logo from "../../assets/logo.png";
import { FaEnvira } from "react-icons/fa";

const Navber = () => {
  return (
    <section className="bg-sky-100 py-[20px]">
      <Container>
        <div className="flex justify-between items-center">
          <div className="w-1/6">
            <img className="w-[150px]" src={Logo} alt="" />
          </div>
          <div className="w-4/6">
            <ul className="flex justify-center gap-[70px]">
              <li className="text-[20px] text-[#370b4f] hover:text-[#d8179f] font-semibold duration-300">
                Home
              </li>
              <li className="text-[20px] text-[#370b4f] hover:text-[#d8179f] font-semibold duration-300">
                About
              </li>
              <li className="text-[20px] text-[#370b4f] hover:text-[#d8179f] font-semibold duration-300">
                Golf
              </li>
              <li className="text-[20px] text-[#370b4f] hover:text-[#d8179f] font-semibold duration-300">
                Place
              </li>
              <li className="text-[20px] text-[#370b4f] hover:text-[#d8179f] font-semibold duration-300">
                Contact
              </li>
            </ul>
          </div>
          <div className="w-1/6">
            <div className="flex justify-end">
              <button className="py-[15px] flex items-center gap-1 px-[30px] text-[20px] hover:bg-transparent border-2 hover:border-2 hover:border-black hover:text-black duration-300 font-semibold rounded-[10px] text-white bg-[#4741a6]">
                Booking Now <FaEnvira />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Navber;
