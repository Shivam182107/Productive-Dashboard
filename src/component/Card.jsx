import { useContext } from "react";
import { appContext } from "../context/AppContext";

// Card.jsx
const Card = ({ item }) => {
  const {
    viewNote,
    setviewNote,
    setselectedNote,
    setisNoteEditClick,
    setNoteData,
  } = useContext(appContext);
  return (
    <div
     
      className="flex flex-col justify-between gap-4 bg-[#141414] backdrop-blur-sm border border-white/10 rounded-xl p-5 hover:border-white/30 transition-all duration-300 h-[220px]"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-2">
        <h2 className="text-xl font-semibold text-white line-clamp-1">
          {item.Title}
        </h2>
        <span className="text-gray-300 text-xs bg-white/10 px-3 py-1 rounded-full whitespace-nowrap">
          {new Date(item.date).toLocaleDateString()}
        </span>
      </div>

      {/* Content */}
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-3 flex-1">
        {item.Description}
      </p>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-2 border-t border-white/10">
        <div className="flex gap-2">
          <button
            className="px-3 py-1.5 rounded-lg border border-white/20 text-gray-300 
                       hover:bg-red-500 hover:border-red-500 hover:text-white 
                       transition-all duration-200 text-sm font-medium cursor-pointer"
            onClick={() => {
              setNoteData((prev) => {
                let arr = [...prev];
                arr = arr.filter((val) => val.id != item.id);
                localStorage.setItem("NoteData", JSON.stringify(arr));
                console.log("deleted ",arr)
                return arr;
              });
            }}
          >
            Delete
          </button>

          <button
            className="px-3 py-1.5 rounded-lg border border-white/20 text-gray-300  
                       hover:bg-white hover:text-black 
                       transition-all duration-200 text-sm font-medium cursor-pointer"
            onClick={() => {
              setisNoteEditClick(true);
              setselectedNote(item);
            }}
          >
            Edit
          </button>
        </div>

        <button
          className="px-4 py-1.5 rounded-lg border border-white/20 text-gray-200
                     hover:bg-white hover:text-black
                     transition-all duration-200 text-sm font-medium cursor-pointer"
          onClick={() => {
            setviewNote(true);
            setselectedNote(item);
          }}
        >
          View
        </button>
      </div>
    </div>
  );
};

export default Card;
