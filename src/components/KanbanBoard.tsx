import { Column } from "./Column";

const KanbanBoard = () => {
  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      <Column title="Todo" status="todo" />
      <Column title="In Progress" status="in-progress" />
      <Column title="Done" status="done" />
    </div>
  );
};

export default KanbanBoard;
