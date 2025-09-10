import TaskCard from "./TaskCard";

interface ColumnProps {
  title: string;
  status: string;
}

export const Column = ({ title, status }: ColumnProps) => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-3 min-h-[500px]">
      <h2 className="text-lg font-semibold mb-2 dark:text-white">{title}</h2>
      <div className="space-y-2">
        {/* Example placeholder tasks */}
        <TaskCard title="Sample Task" priority="high" dueDate="2025-09-15" />
      </div>
    </div>
  );
};
