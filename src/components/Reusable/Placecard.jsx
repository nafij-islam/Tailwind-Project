import React from "react";

const Placecard = ({ src, heading, btntext, pera }) => {
  return (
    <div>
      <div className="w-[350px] border-2 border-sky-300 p-2 hover:shadow-lg shadow-indigo-600 duration-200">
        <div className="pb-4">
          <img src={src} alt="" />
        </div>
        <h2 className="text-sky-500 font-medium text-[30px] pb-3">{heading}</h2>
        <p className="text-[16px] pb-3 w-[280px]">{pera}</p>

        <button className="py-[10px]  flex items-center gap-[7px] px-[30px] text-[20px] hover:bg-transparent border-2 hover:border-2 hover:border-black hover:text-black duration-300 font-semibold rounded-[10px] text-white bg-[#4741a6]">
          {btntext}
        </button>
      </div>
    </div>
  );
};

export default Placecard;
