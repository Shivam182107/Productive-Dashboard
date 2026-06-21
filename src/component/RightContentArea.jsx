import React, { useContext } from "react";
import { appContext } from "../context/AppContext";
import Note from "../pages/Note";
import Clock from "./Clock";
import Calculator from "./CaluCulator";

const RightContentArea = () => {
    const {ActiveDashBoardContent}=useContext(appContext);
  return (
    <>
      {ActiveDashBoardContent==="calculator"?<Calculator/>:
      ActiveDashBoardContent==="clock"?<Clock/>:
      ActiveDashBoardContent==="note"?
      <Note/>
        :<div className="flex-1 bg-black flex justify-center items-center p-6 overflow-auto  ">
        {/* Your main content goes here */}
        <div className="text-white ">
          <h1 className="text-5xl font-bold">Hii i am Shivam Ranjan Moharana </h1>
          <p className=" mt-4 text-3xl font-bold" >Wellcome to my Dashboard</p>
        </div>
      </div>}
    </>
  );
};

export default RightContentArea;
