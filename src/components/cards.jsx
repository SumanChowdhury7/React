import React from "react";

const UserCard = ({ elem, index, onDelete }) => {
  return (
    <div
      key={index}
      className="bg-gray-900 max-h-[420px] py-5 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition flex items-center flex-col"
    >
      <div className="h-50 px-25 pt-5 w-full overflow-hidden">
        <img
          src={elem.image}
          alt={elem.name}
          className="w-full h-[90%] object-cover rounded-[50%]"
        />
      </div>
      <div className="flex items-center flex-col">
        <h1 className="font-bold text-white text-[40px]">
          {elem.name}
        </h1>

        <p className="text-emerald-400 font-medium mt-1">
          {elem.role}
        </p>

        <p className="text-gray-300 text-sm mt-3 leading-relaxed">
          {elem.desc}
        </p>

        {/* Button */}
        <button
          onClick={() => onDelete(index)}
          className="w-full bg-red-600 hover:bg-red-700 transition py-2 rounded-lg font-semibold mt-2"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
