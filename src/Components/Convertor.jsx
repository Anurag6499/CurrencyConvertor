import React from "react";
import { IoSwapHorizontalSharp } from "react-icons/io5";

const Convertor = ({ swapCurrency }) => {
  return (
    <div className=" flex items-center justify-center text-center ">
      <button
        onClick={swapCurrency}
        className=" w-10 h-10 flex rounded-full items-center justify-center bg-rose-500 hover:bg-rose-600 text-white"
      >
        {<IoSwapHorizontalSharp className="rotate-90 sm:rotate-0" />}
      </button>
    </div>
  );
};

export default Convertor;
