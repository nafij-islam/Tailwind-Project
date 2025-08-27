import React from "react";
import Container from "./../Reusable/Container";
import img2 from "../../assets/img2.jpg";
import { MdSnowshoeing } from "react-icons/md";


const Banner = () => {
  return (
    <section className="bg-sky-100 py-[90px]">
      <Container>
        <div className="flex">
          <div className="w-3/6">
            <h1 className="text-[60px] font-bold w-[700px] leading-[80px] text-sky-400 font-heading">
              Welcome to Sylhet Paradise of Green
            </h1>
            <p className="w-[480px] pt-[30px] text-[#575353c1] pb-[35px]">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil
              rem sit dolorum quis, eligendi sapiente? Aperiam labore eaque
              consectetur facilis.
            </p>

            <button className="py-[10px] flex items-center gap-[7px] px-[30px] text-[20px] hover:bg-transparent border-2 hover:border-2 hover:border-black hover:text-black duration-300 font-semibold rounded-[10px] text-white bg-[#4741a6]">
              Visit Now
              <MdSnowshoeing />

            </button>
          </div>
          <div className="w-3/6">
            <img
              className="rounded-[15px] border-[10px] border-[#51a8d0]"
              src={img2}
              alt=""
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Banner;
