import React, { useState } from "react";

const Calculator = () => {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("0");
  };

  const handleBackspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleEquals = () => {
    if (!expression) return;
    try {
      const evalResult = eval(expression.replace(/×/g, "*").replace(/÷/g, "/"));
      if (
        evalResult === undefined ||
        isNaN(evalResult) ||
        !isFinite(evalResult)
      ) {
        setResult("Error");
      } else {
        setResult(String(evalResult));
      }
    } catch (err) {
      setResult("Error");
    }
  };

  const buttons = [
    { label: "AC", type: "action", onClick: handleClear },
    { label: "⌫", type: "action", onClick: handleBackspace },
    { label: "%", type: "operator", onClick: () => handleClick("%") },
    { label: "÷", type: "operator", onClick: () => handleClick("÷") },
    { label: "7", type: "number", onClick: () => handleClick("7") },
    { label: "8", type: "number", onClick: () => handleClick("8") },
    { label: "9", type: "number", onClick: () => handleClick("9") },
    { label: "×", type: "operator", onClick: () => handleClick("×") },
    { label: "4", type: "number", onClick: () => handleClick("4") },
    { label: "5", type: "number", onClick: () => handleClick("5") },
    { label: "6", type: "number", onClick: () => handleClick("6") },
    { label: "-", type: "operator", onClick: () => handleClick("-") },
    { label: "1", type: "number", onClick: () => handleClick("1") },
    { label: "2", type: "number", onClick: () => handleClick("2") },
    { label: "3", type: "number", onClick: () => handleClick("3") },
    { label: "+", type: "operator", onClick: () => handleClick("+") },
    { label: "0", type: "number wide", onClick: () => handleClick("0") },
    { label: ".", type: "number", onClick: () => handleClick(".") },
    { label: "=", type: "equals", onClick: handleEquals },
  ];

  const getButtonStyle = (type) => {
    switch (type) {
      case "action":
        return "bg-[#282828] text-gray-300 hover:bg-[#363636]";
      case "operator":
        return "bg-[#282828] text-white hover:bg-[#3a3a3a]";
      case "equals":
        return "bg-white text-black hover:bg-gray-200 col-span-1";
      case "number wide":
        return "bg-[#1c1c1c] text-white hover:bg-[#262626] col-span-2";
      default:
        return "bg-[#1c1c1c] text-white hover:bg-[#262626]";
    }
  };

  return (
    <div className="flex-1 bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-[#141414] border border-white/10 rounded-2xl shadow-2xl p-5">
        <div className="bg-[#0c0c0c] rounded-xl px-5 py-6 mb-5 border border-white/5 text-right overflow-hidden">
          <p className="text-gray-500 text-sm h-5 truncate">
            {expression || " "}
          </p>
          <p className="text-white text-4xl font-bold tabular-nums truncate mt-1">
            {result}
          </p>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              className={`py-4 rounded-xl font-semibold text-lg transition-all duration-150 cursor-pointer active:scale-95 ${getButtonStyle(
                btn.type,
              )} ${btn.type === "number wide" ? "col-span-2" : ""}`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
