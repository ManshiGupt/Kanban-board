interface TaskCardProps {
  title: string;
  priority: "low" | "medium" | "high";
  dueDate: string;
}

const priorityColors = {
  low: "bg-green-200 text-green-800",
  medium: "bg-yellow-200 text-yellow-800",
  high: "bg-red-200 text-red-800",
};

const TaskCard = ({ title, priority, dueDate }: TaskCardProps) => {
  return (
    <div className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow-md">
      <h3 className="font-medium text-gray-900 dark:text-white">{title}</h3>
      <div className="flex justify-between mt-2 text-sm">
        <span className={`px-2 py-1 rounded ${priorityColors[priority]}`}>
          {priority}
        </span>
        <span className="text-gray-500 dark:text-gray-300">{dueDate}</span>
      </div>
    </div>
  );
};

export default TaskCard;
