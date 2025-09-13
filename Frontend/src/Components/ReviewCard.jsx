import React from "react";
import { GiHoneycomb } from "react-icons/gi";

const ReviewCard = ({ review, index }) => {
  return (
    <div
      id={review.id}
      className={`reviewCard ${
        index % 2 === 0
          ? "bg-blue-700 border-none text-white"
          : "bg-white border border-black text-black"
      } p-4 snap-center shrink-0 w-88 rounded-md`}
    >
      <p className="my-4 text-sm h-72 overflow-hidden">
        {review.text || "This is a sample review text."}
      </p>

      <div className="userInfo flex items-center justify-between">
        <div className="left flex items-center gap-3">
          <div className="userImg w-12 h-12 rounded-md overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src={review.image}
              alt="Review Image"
              loading="lazy"
            />
          </div>

          <div className="userNameRole">
            <h4 className="font-medium">{review.name}</h4>
            <p className="text-sm">{review.role}</p>
          </div>
        </div>

        <div className="right">
          <GiHoneycomb size={25} opacity={50} />
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
