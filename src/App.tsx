import React from "react";
import KanbanBoard from "./components/KanbanBoard";
// import ThemeToggle from "./components/ThemeToggle";
// import FilterBar from "./components/FilterBar";
// import ProgressBar from "./components/ProgressBar";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Header */}
      <header className="flex flex-col gap-4 p-4 bg-gray-100 dark:bg-gray-800 shadow-md">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Kanban Board
          </h1>
          {/* <ThemeToggle /> */}
        </div>
        {/* <FilterBar />
        <ProgressBar progress={40} /> */}
      </header>

      {/* Main Content */}
      <main className="p-4">
        <KanbanBoard />
      </main>
    </div>
  );
};

export default App;
