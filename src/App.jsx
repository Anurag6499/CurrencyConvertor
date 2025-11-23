import React from "react";
import InputBox from "./Components/InputBox";
import Convertor from "./Components/Convertor";
import { useState, useEffect } from "react";

const App = () => {
  const [amount, setAmount] = useState(null);

  const [currencies, setCurrencies] = useState([]);

  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchData() {
    try {
      await fetch(`https://api.frankfurter.app/currencies`)
        .then((res) => res.json())
        .then((data) => setCurrencies(Object.keys(data)));
    } catch (error) {
      console.log("Error", error);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const swapCurrency = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertCurrency = async () => {
    if (!amount) return;
    setLoading(true);
    console.log(amount);
    try {
      const res = await fetch(
        `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`
      );

      const data = await res.json();

      if (!res.ok) {
        window.alert(data.message);
        return;
      }

      setConvertedAmount(data.rates[toCurrency] + " " + toCurrency);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-300 flex justify-center ">
      <div className="w-1/2  bg-white  rounded-xl my-auto shadow-mds ">
        <h1 className="text-gray-900 font-bold mx-2  text-xl mt-2 ml-2">
          Currency Convertor
        </h1>
        <div className="flex basis-1/3 justify-between m-2 flex-col sm:flex-row gap-2">
          <InputBox
            label={"From"}
            currencies={currencies}
            currency={fromCurrency}
            setCurrency={setFromCurrency}
          />
          <Convertor swapCurrency={swapCurrency} />
          <InputBox
            label={"To"}
            currencies={currencies}
            currency={toCurrency}
            setCurrency={setToCurrency}
          />
        </div>
        <div className="mx-2 mt-2">
          <label htmlFor="">Amount:</label>
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
            className="w-full outline rounded-md h-8 pl-3"
          />
        </div>

        <div className="flex justify-end mt-2">
          <button
            className={`px-2 py-2 bg-blue-500 m-2 rounded-md text-white hover:bg-red-300 ${
              loading ? "animate-pulse" : ""
            }`}
            onClick={() => convertCurrency()}
          >
            Convert
          </button>
        </div>

        {convertedAmount && (
          <div className="flex justify-end p-2">
            <span className="text-green-300 ">
              Converted Amount : {convertedAmount}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
