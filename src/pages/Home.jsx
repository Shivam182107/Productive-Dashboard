import React, { useContext } from "react";
import RightContentArea from "../component/RightContentArea";
import { appContext } from "../context/AppContext";
import { RiMenu3Fill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
const Home = () => {
  const {
    ActiveDashBoardContent,
    setActiveDashBoardContent,
    isleftbarOpen,
    setisleftbarOpen,
  } = useContext(appContext);

  function handleActiveDashBoardContent(content) {
    setActiveDashBoardContent(content);
  }

  return (
    <>
      <div className="flex h-screen bg-gray-950">
        {/* mobile view side bar  */}
        <div
          className={`md:hidden ${isleftbarOpen ? "hidden" : ""}  bg-black border-r border-gray-400 px-4`}
        >
          <div className="flex justify-center mt-4">
            <button
              className="bg-black text-white  px-2 py-2 cursor-pointer rounded-md hover:bg-white/10"
              onClick={() => setisleftbarOpen(true)}
            >
              <RiMenu3Fill size={22} />
            </button>
          </div>
        </div>
        {/* mobile view left bar  */}
        {isleftbarOpen && (
          <div className="md:hidden w-full relative  bg-black border-r border-[#363636] ">
            <button
              className="bg-balck text-white  p-2 absolute cursor-pointer right-4 top-4 rounded-md hover:bg-white/10"
              onClick={() => setisleftbarOpen(false)}
            >
              <IoCloseSharp size={22} />
            </button>
            <div className="flex flex-col w-full gap-2 mt-20 px-4">
              <div
                onClick={() => {
                  handleActiveDashBoardContent("home");
                  setisleftbarOpen(false);
                }}
                className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "home" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
              >
                <span className="text-sm md:text-base">Home</span>
              </div>

              <div
                onClick={() => {
                  handleActiveDashBoardContent("note");
                  setisleftbarOpen(false);
                }}
                className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "note" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
              >
                <span className="text-sm md:text-base">Note</span>
              </div>

              <div
                onClick={() => {
                  handleActiveDashBoardContent("clock");
                  setisleftbarOpen(false);
                }}
                className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "clock" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
              >
                <span className="text-sm md:text-base">Clock</span>
              </div>

              <div
                onClick={() => {
                  handleActiveDashBoardContent("calculator");
                  setisleftbarOpen(false);
                }}
                className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "calculatorf" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
              >
                <span className="text-sm md:text-base">Calculator</span>
              </div>
            </div>
          </div>
        )}

        {/* desktop side bar */}
        <div className="hiiden md:w-64 bg-black border-r border-[#363636] hidden md:flex flex-col items-center py-8 px-2 md:px-4">
          {/* Brand/Logo */}
          <div className="text-xl md:text-2xl font-bold text-white tracking-tight mb-12 md:mb-16 text-center">
            Shivam's Dashboard
          </div>

          {/* Navigation Links - Vertical */}
          <div className="flex flex-col w-full gap-2">
            <div
              onClick={() => handleActiveDashBoardContent("home")}
              className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "home" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
            >
              <span className="text-sm md:text-base">Home</span>
            </div>

            <div
              onClick={() => handleActiveDashBoardContent("note")}
              className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "note" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
            >
              <span className="text-sm md:text-base">Note</span>
            </div>

            <div
              onClick={() => handleActiveDashBoardContent("clock")}
              className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "clock" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
            >
              <span className="text-sm md:text-base">Clock</span>
            </div>

            <div
              onClick={() => handleActiveDashBoardContent("calculator")}
              className={`w-full px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-white/10 ${ActiveDashBoardContent === "calculatorf" ? "text-white bg-white/10" : ""} rounded-md transition-colors duration-200 cursor-pointer flex items-center justify-center md:justify-start`}
            >
              <span className="text-sm md:text-base">Calculator</span>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <RightContentArea />
      </div>
    </>
  );
};

export default Home;
