import React from "react";
import Button from "./Button";
import { useState, useEffect } from "react";


function Calculator() {

  const [number, setNumber] = useState("");

  const handleClick = (value) => {
    console.log(value);

    if (value === "C") {
      setNumber("");
      return;
    }

    if (value === "DEL") {
      setNumber((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {

        const safeNumber = number.replace(/\b0+(\d)/g, '$1');
        setNumber(eval(safeNumber).toString());
      } catch (error) {
        setNumber("Undefined");
      }
    }
    if (number === "" && value === "00") return;

    if(value !== "=")
      setNumber((prev) => prev + value);
  }

  useEffect(() => {
    const handleKey = (e) => {

      const key = e.key;

      const allowedKeys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "+", "-", "*", "/", "."];

      if (allowedKeys.includes(key)) {
        handleClick(key);
      }

      if (key === "Enter") {
        handleClick("=")
      }

      if (key === "Backspace") {
        handleClick("DEL")
      }

      if (key === "Escape") {
        handleClick("C")
      }

    }
    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [number]);

  return (


    <div
   
      className="min-h-screen flex items-center justify-center 
    bg-linear-to-r  from-[#48cae4] via-[#0077b6 to-[#023e8a] ">

      <div className="bg-linear-to-r from-[#3142be] via-[#4472d3] to-[#05d7ea] p-4 rounded-xl shadow-lg">

        <div className="bg-white border-4  border-cyan-400  hover:border-blue-500  rounded-2xl p-6 mb-6 ">
          <input
            type="text"
            value={number}
            readOnly
            onChange={(e) => setNumber(e.target.value)}
            className="w-full outline-none text-right text-2xl font-semibold text-gray-900"
          />
        </div>


        <div className="grid grid-cols-4 gap-2">
          <Button label="C" onClick={handleClick} />
          <Button label="DEL" onClick={handleClick} />
          <Button label="/" onClick={handleClick} />
          <Button label="*" onClick={handleClick} />

          <Button label="7" onClick={handleClick} />
          <Button label="8" onClick={handleClick} />
          <Button label="9" onClick={handleClick} />
          <Button label="-" onClick={handleClick} />

          <Button label="4" onClick={handleClick} />
          <Button label="5" onClick={handleClick} />
          <Button label="6" onClick={handleClick} />
          <Button label="=" onClick={handleClick} />

          <Button label="1" onClick={handleClick} />
          <Button label="2" onClick={handleClick} />
          <Button label="3" onClick={handleClick} />
          <Button label="+" onClick={handleClick} className="row-span-2" />


          <Button label="00" onClick={handleClick} />
          <Button label="0" onClick={handleClick} />
          <Button label="." onClick={handleClick} />

        </div>
      </div>
    </div>
  );
}

export default Calculator;








