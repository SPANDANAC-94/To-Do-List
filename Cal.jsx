import React, { useState } from "react";

const Cal=()=>{
  const[Input, setInput]=useState("");

 const buttons = [
    "AC","DEL","/","*","←",
    "7","8","9","-",
    "4","5","6","+",
    "1","2","3","=",
    "0",".","%"
  ];
  const Clickbtn=(value) => {
    if (value == "AC") {
      setInput("");
    }
     else if (value =="←") 
        {
      setInput(Input.slice(0, -1));
    } 
    else if (value =="=") {
       setInput(eval(Input).toString());
      } 
    else
    {
      setInput(Input + value);
    }
  };

  return (
    <div className="flex h-screen bg-blue-300 p-6">
      <div className="bg-gray-400 rounded-xl shadow-xl p-6 w-80">
        <div className="text-right text-2xl font-mono bg-pink-300 rounded p-4 mb-4 min-h-[60px]">
        {Input||"0"}
        </div>
        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn,i) => (
            <button
              key={i}
              onClick={() =>Clickbtn(btn)}
              className="p-4 text-xl font-semibold rounded-lg bg-pink-200 hover:bg-blue-300 transition">
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cal;