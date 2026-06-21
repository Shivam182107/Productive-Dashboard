import React, { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (num) => String(num).padStart(2, "0");

  let hours = time.getHours();
  const minutes = pad(time.getMinutes());
  const seconds = pad(time.getSeconds());
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  hours = pad(hours);

  const dateString = time.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex-1 bg-black flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6 bg-[#141414] border border-white/10 rounded-2xl px-16 py-12 shadow-2xl">
        <div className="flex items-end gap-3">
          <span className="text-7xl md:text-8xl font-bold text-white tabular-nums tracking-tight">
            {hours}
          </span>
          <span className="text-7xl md:text-8xl font-bold text-white/30 -mb-1">
            :
          </span>
          <span className="text-7xl md:text-8xl font-bold text-white tabular-nums tracking-tight">
            {minutes}
          </span>
          <span className="text-7xl md:text-8xl font-bold text-white/30 -mb-1">
            :
          </span>
          <span className="text-7xl md:text-8xl font-bold text-white tabular-nums tracking-tight">
            {seconds}
          </span>
          <span className="text-2xl md:text-3xl font-semibold text-gray-400 mb-2 ml-2">
            {ampm}
          </span>
        </div>

        <div className="flex gap-12 text-gray-500 text-xs uppercase tracking-widest -mt-2">
          <span className="w-[3.5rem] text-center">Hours</span>
          <span className="w-[3.5rem] text-center">Minutes</span>
          <span className="w-[3.5rem] text-center">Seconds</span>
        </div>

        <div className="text-gray-400 text-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
          {dateString}
        </div>
      </div>
    </div>
  );
};

export default Clock;
