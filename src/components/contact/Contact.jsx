import React from "react";
import { IoCallSharp } from "react-icons/io5";
import { CgMail } from "react-icons/cg";
import { FaLocationDot } from "react-icons/fa6";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

import { FaInstagram } from "react-icons/fa";

import Container from "./../Reusable/Container";

const Contact = () => {
  return (
    <section className="bg-sky-200 py-[90px]">
      <Container>
        <div className="bg-[#4741a6] flex rounded-[10px]">
          <div className="w-3/6 pl-[70px] py-[60px]">
            <h2 className="text-[60px] pb-[25px] text-white font-semibold font-heading">
              Contact Us
            </h2>
            <h3 className="flex pb-[25px] text-white gap-2 items-center text-[25px]">
              <IoCallSharp />
              +88099999999
            </h3>
            <h3 className="flex text-white pb-[25px] gap-2 items-center text-[25px]">
              <CgMail />
              sahariannafis70@gmail.com
            </h3>
            <h3 className="flex text-white gap-2 items-center text-[25px]">
              <FaLocationDot />
              Sylhet,Moulovibazar,Bangladesh
            </h3>

            <div className="pt-[40px]">
              <h3 className="text-white text-[35px] font-heading font-semibold">
                Follow Us
              </h3>
              <div className="flex gap-4 text-[#2effee] text-[25px] pt-[15px]">
                <FaSquareFacebook />
                <FaInstagram />
                <FaTwitter />
              </div>
            </div>
          </div>
          <div className="w-3/6">
            <div className="py-[60px]">
              <label className="block text-[25px] pb-2 font-medium text-white font-heading">
                Name
              </label>
              <input
                className="text-white border-2 outline-none text-[20px] border-white rounded-[5px] py-[10px] px-[5px] w-[70%]"
                type="text"
                placeholder="Enter Your Name"
              />

              <label className="block text-[25px] pb-2 pt-[20px] font-medium text-white font-heading">
                Email
              </label>
              <input
                className="text-white border-2 outline-none text-[20px] border-white rounded-[5px] py-[10px] px-[5px] w-[70%]"
                type="email"
                placeholder="Enter Your Email"
              />

              <label className="block text-[25px] pb-2 pt-[20px] font-medium text-white font-heading">
                Location
              </label>
              <input
                className="text-white border-2 outline-none text-[20px] border-white rounded-[5px] py-[10px] px-[5px] w-[70%]"
                type="text"
                required
                placeholder="Enter Your Location"
              />
              <button className="py-[10px] w-[70%] text-center mt-[30px]  items-center  px-[30px] text-[25px] hover:bg-transparent border-2 hover:border-2 hover:border-white hover:text-white duration-300 font-semibold rounded-[10px] text-white bg-[#1dcfd8]">
                Submit 
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
