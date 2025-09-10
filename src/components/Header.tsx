import ThemeToggle from "./ThemeToggle";
import FilterBar from "./FilterBar";
import ProgressBar from "./ProgressBar";

const Header = () => {
  return (
    <header className="flex flex-col gap-3 p-4 bg-gray-100 dark:bg-gray-900 shadow-md">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold dark:text-white">Kanban Board</h1>
        {/* <ThemeToggle /> */}
      </div>
      <FilterBar />
      <ProgressBar progress={40} />
    </header>
  );
};

export default Header;
