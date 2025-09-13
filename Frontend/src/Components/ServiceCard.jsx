import React from "react";
import { IoIosArrowRoundForward } from "react-icons/io";

const ServiceCard = ({ service }) => {
  return (
    <div className="card relative rounded-xl bg-white hover:shadow-[0px_4px_0px_#1D4ED8] transition-all duration-300">
      {/* Thumbnail */}
      <div className="thumbnail relative rounded-tl-xl rounded-tr-xl w-full h-48 overflow-hidden">
        <img
          loading="lazy"
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
        />
        <div className="imgOverlay bg-green-300/10 w-full h-48 absolute top-0 z-50"></div>
      </div>

      <div className="info p-3">
        {/* Icon */}
        <div className="serviceIcon absolute top-40 left-8 w-14 h-14 rounded-full bg-black mt-3 flex items-center justify-center border-5 border-white">
          {service.icon}
        </div>

        {/* Title */}
        <h4 className="text-start font-semibold mt-8">{service.title}</h4>

        {/* Description */}
        <p className="text-start text-black/75 mt-2 text-sm h-20 overflow-hidden">
          {service.description}
        </p>

        <div className="learnMoreBtn flex items-center py-3 font-medium">
          <button className="text-blue-700 text-sm flex items-center gap-3 cursor-pointer">
            Learn more <IoIosArrowRoundForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
