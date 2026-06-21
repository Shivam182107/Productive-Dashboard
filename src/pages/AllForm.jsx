import React, { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { appContext } from "../context/AppContext";
import { v4 as uuidv4 } from "uuid";

const AllForm = ({ setisformOpen }) => {
  const { NoteData,setNoteData,setisNoteEditClick,isNoteEditClick,selectedNote,setselectedNote } = useContext(appContext);
  let {
    register,
    watch,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    let note={
        id:uuidv4(),
        ...data
    }
    if(isNoteEditClick){
        setNoteData((prev)=>{
            let arr=[...prev];
            let updatednote={id:selectedNote.id,...data}
            arr=arr.map(val=>val.id==selectedNote.id?updatednote:val);
            localStorage.setItem("NoteData",JSON.stringify(arr));
            return arr;
        })
        setselectedNote(null);
        setisNoteEditClick(false);
        return;
    }
    setNoteData(prev=>[note,...prev]);
    let notesFromls=JSON.parse(localStorage.getItem("NoteData"))||[];
    if(notesFromls.length===0){
        localStorage.setItem("NoteData",JSON.stringify([note]))
    }else {    
        localStorage.setItem("NoteData",JSON.stringify([note,...notesFromls]))
    }
    reset();
    setisformOpen(false);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 px-4">
        <div className="w-full max-w-md p-8 bg-black rounded-2xl shadow-2xl border border-white/10">
          <h2 className="text-2xl font-bold text-white mb-1 text-center">
            Create New Note
          </h2>
          <p className="text-sm text-gray-500 mb-6 text-center">
            Fill in the details below
          </p>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label
                htmlFor="Title"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Title
              </label>
              <input
                type="text"
                name="Title"
                id="Title"
                defaultValue={isNoteEditClick?selectedNote?.Title:""}
                placeholder="Enter note title"
                className={`w-full px-4 py-3 bg-[#282828] text-white placeholder-gray-500 border rounded-lg outline-none transition-all duration-200 ${
                  errors.Title
                    ? "border-red-500"
                    : "border-transparent focus:border-gray-500"
                }`}
                {...register("Title", {
                  required: { value: true, message: "This field is required" },
                })}
              />
              {errors.Title && (
                <p className="text-red-500 text-xs mt-1.5">
                  {errors.Title.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="Description"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Description
              </label>
              <textarea
                name="Description"
                id="Description"
                placeholder="Enter note description"
                rows="4"
                defaultValue={isNoteEditClick?selectedNote?.Description:""}
                className={`w-full px-4 py-3 bg-[#282828] text-white placeholder-gray-500 border rounded-lg outline-none resize-none transition-all duration-200 ${
                  errors.Description
                    ? "border-red-500"
                    : "border-transparent focus:border-gray-500"
                }`}
                {...register("Description", {
                  required: { value: true, message: "This field is required" },
                })}
              ></textarea>
              {errors.Description && (
                <p className="text-red-500 text-xs mt-1.5">
                  {errors.Description.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Enter Date
              </label>
              <input
                type="date"
                name="date"
                id="date"
                defaultValue={isNoteEditClick?selectedNote?.date:""}
                className={`w-full px-4 py-3 bg-[#282828] text-white border rounded-lg outline-none transition-all duration-200 [color-scheme:dark] ${
                  errors.date
                    ? "border-red-500"
                    : "border-transparent focus:border-gray-500"
                }`}
                {...register("date", {
                  required: { value: true, message: "This field is required" },
                })}
              />
              {errors.date && (
                <p className="text-red-500 text-xs mt-1.5">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div className="flex justify-between gap-4 pt-3">
              <button
                type="button"
                className="w-1/2 bg-transparent border border-gray-700 text-gray-300 py-3 rounded-lg font-semibold hover:bg-[#282828] hover:text-white transition-all duration-200 cursor-pointer"
                onClick={() => {
                  setisformOpen(false);
                  if(selectedNote){
                      setselectedNote(null)
                    }
                  if(isNoteEditClick){
                      setisNoteEditClick(false)
                    }
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all duration-200 cursor-pointer"
              >
                {isNoteEditClick ? "Update Note" : "Create Note"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AllForm;