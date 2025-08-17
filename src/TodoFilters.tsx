import React from "react";

interface TodoFiltersProps {
  filter: "all" | "active" | "completed";
  setFilter: (filter: "all" | "active" | "completed") => void;
  count: number;
}

const TodoFilters: React.FC<TodoFiltersProps> = ({ filter, setFilter, count }) => {
  return (
    <div className="flex items-center gap-5 mt-10 mb-5">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f as "all" | "active" | "completed")}
          className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300 ease-in-out ${
            filter === f
              ? "bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white shadow-lg scale-105 text-base"
              : "bg-gray-100 text-gray-600 hover:bg-gradient-to-r hover:from-green-400 hover:via-teal-400 hover:to-cyan-400 hover:text-white hover:shadow-lg hover:scale-105"
          }`}
        >
          {f[0].toUpperCase() + f.slice(1)}
        </button>
      ))}
      <span className="ml-auto text-lg font-semibold text-indigo-700 italic">
        {count} item{count !== 1 ? "s" : ""}
      </span>
    </div>
  );
};

export default TodoFilters;
