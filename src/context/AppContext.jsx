import React, { createContext, useState } from "react";

export const appContext=createContext();

const AppContext = ({ children }) => {
  // note state 
    const [NoteData,setNoteData]=useState(JSON.parse(localStorage.getItem("NoteData")) || []);
    const [viewNote,setviewNote]=useState(false);
    const [selectedNote,setselectedNote]=useState(null);
    const [isNoteEditClick,setisNoteEditClick]=useState(false);

    // dashboard satates 
    const [ActiveDashBoardContent,setActiveDashBoardContent]=useState("home");
    const [isleftbarOpen,setisleftbarOpen]=useState(false);
  return <>
  <appContext.Provider value={{
 NoteData,setNoteData,
 ActiveDashBoardContent,setActiveDashBoardContent,
 isleftbarOpen,setisleftbarOpen,
 viewNote,setviewNote,
 selectedNote,setselectedNote,
 isNoteEditClick,setisNoteEditClick
  }}>
  {children}
  </appContext.Provider>
  
  </>;
};

export default AppContext;
