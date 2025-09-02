import React from "react";
import Marquee from "react-fast-marquee";
import { Link } from "react-router";

const LatestNews = () => {
  return (
    <div className="flex gap-2 items-center justify-center py-3 my-3 bg-gray-300">
      <p className="bg-[#D72050] text-white px-3 py-2">Latest</p>
      <Marquee pauseOnHover={true} speed={50} gradient={false}>
        <Link className="mx-3 text-black space-x-10" to={"/news"}>
          {" "}
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse ipsa
          reiciendis beatae molestias.{" "}
        </Link>
        <Link className="mx-3 text-black space-x-10" to={"/"}>
          {" "}
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Molestias
          quo debitis est eaque, repudiandae iste modi, sed odio fugiat vel
          maxime sunt nisi eos esse{" "}
        </Link>
      </Marquee>
    </div>
  );
};

export default LatestNews;
