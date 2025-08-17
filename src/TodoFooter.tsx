import React from "react";

interface TodoFooterProps {
  leftCount: number;
  clearCompleted: () => void;
}

const TodoFooter: React.FC<TodoFooterProps> = ({ leftCount, clearCompleted }) => {
  return (
    <div className="mt-6 flex justify-between items-center text-sm font-medium">
      <span className="text-red-700 text-lg font-medium">
        {leftCount} task{leftCount !== 1 ? "s" : ""} left
      </span>
      <button
        onClick={clearCompleted}
        className="px-5 py-2 rounded-full
          bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500
          text-white text-base font-medium shadow-md
          hover:brightness-110 transition duration-300 ease-in-out"
      >
        Clear completed
      </button>
    </div>
  );
};

export default TodoFooter;
