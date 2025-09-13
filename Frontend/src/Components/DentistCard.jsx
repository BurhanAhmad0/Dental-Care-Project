import React from "react";
import { FaInstagramSquare, FaLinkedin } from "react-icons/fa";

const DentistCard = ({ dentist }) => {
  return (
    <div id={dentist.id} className="relative flex flex-col items-center">
      {/* Image */}
      <div className="profileImg w-72 h-72 rounded-full overflow-hidden">
        <img
          loading="lazy"
          className="w-full h-full object-cover"
          src={dentist.image}
          alt="Dentist Image"
        />
      </div>

      {/* Info */}
      <div className="info absolute bottom-0 bg-white rounded-lg shadow-[0_-8px_30px_rgba(256,256,256,1)] flex items-center justify-between p-4 w-full">
        <div className="left">
          <h3 className="font-semibold text-lg">{dentist.name}</h3>
          <p className="text-xs text-gray-500">{dentist.role}</p>
        </div>

        <div className="right flex gap-3">
          <button className="cursor-pointer">
            <FaInstagramSquare size={20} />
          </button>
          <button className="cursor-pointer">
            <FaLinkedin size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DentistCard;
