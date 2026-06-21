// Note.jsx
import React, { useContext, useState } from "react";
import Card from "../component/Card";
import { appContext } from "../context/AppContext";
import AllForm from "./AllForm";
import { FaPlus } from "react-icons/fa6";
import ViewNote from "./ViewNote";

const Note = () => {
  const { NoteData,viewNote,isNoteEditClick,} = useContext(appContext);
  const [isformOpen, setisformOpen] = useState(false);
  let Notefromdb=JSON.parse(localStorage.getItem("NoteData"))||[];

  return (
    <>
      {viewNote?(<ViewNote />):
      isformOpen||isNoteEditClick ? (
        <AllForm setisformOpen={setisformOpen} />
      ) : (
        <div className="flex-1 bg-black p-6 overflow-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-white">Note</h1>

            <button
              className="bg-white text-black py-2.5 px-8 rounded-lg font-semibold
                         hover:bg-gray-200 transition-all duration-200 cursor-pointer flex gap-2 items-center"
              onClick={() => {
                setisformOpen(true);
              }}
            >
              <FaPlus className="text-sm"/> <span className="text-md">Create Note</span>
            </button>
          </div>

          {/* tab component */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Notefromdb.length > 0 ? (
              Notefromdb.map((val) => <Card key={val.id} item={val} />)
            ) : (
              <p className="text-gray-500 col-span-full text-center py-20">
                No notes yet. Create your first one!
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Note;
