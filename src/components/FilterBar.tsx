import { useState } from "react";

const FilterBar = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("priority");

  return (
    <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        className="w-full md:w-1/3 px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Sort */}
      <select
        className="px-3 py-2 border rounded dark:bg-gray-700 dark:text-white"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="priority">Sort by Priority</option>
        <option value="dueDate">Sort by Due Date</option>
        <option value="status">Sort by Status</option>
      </select>
    </div>
  );
};

export default FilterBar;
