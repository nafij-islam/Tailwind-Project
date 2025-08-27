import React from "react";
import Container from "./../Reusable/Container";
import best from "../../assets/bestimg.jpg";

const Best = () => {
  return (
    <section className="py-[90px] bg-sky-100">
      <Container>

        <div>
            <h2 className="text-center text-[70px] font-heading font-semibold text-[#57328b] pb-10">featured-waterfall</h2>
        </div>
        <div className="group relative overflow-hidden rounded-[20px]">
          <div>
            <img src={best} alt="" />
          </div>
          <div className="w-full h-full bg-[#574ece8c] absolute top-0 left-[-100%]  duration-500  group-hover:left-0 opacity-0 group-hover:opacity-100">
            <h2 className="text-[70px] font-heading opacity-100 text-white pt-[100px] pl-[30px] font-semibold">
              Falling in love with waterfalls.
            </h2>
            <p className="pl-[30px] w-[920px] text-[24px] pt-[30px] leading-[40px] text-[#e6dddde3]">
              "Amidst the untouched wilderness, the waterfall cascades
              gracefully, carving its way through rugged cliffs and lush
              greenery. Each drop dances to the rhythm of nature, creating a
              melody that soothes the soul. Here, time slows down, and serenity
              embraces every breath you take."A journey to the heart of nature
              begins here, where powerful streams of water plunge into the
              depths below, creating an eternal spectacle of beauty. Surrounded
              by towering cliffs and vibrant landscapes, this waterfall reminds
              us of nature’s raw strength and its tender elegance.""
            </p>
            <button className="py-[10px] ml-[30px] mt-[40px] flex items-center gap-[7px] px-[30px] text-[30px] hover:bg-transparent border-2 hover:border-b-white  font-semibold rounded-[10px] text-white bg-[#4741a6]">
              Explore Now
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Best;
