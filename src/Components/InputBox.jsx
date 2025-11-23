const InputBox = ({ label, currencies, currency, setCurrency }) => {
  return (
    <div className=" flex flex-col ">
      <label htmlFor="">{label}:</label>
      <select
        name=""
        id=""
        className="bg-gray-300 w-30 rounded-md h-6 focus:outline-none w-full  sm:w-30  md:w-40  lg:w-50 "
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      >
        {currencies.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
};

export default InputBox;
