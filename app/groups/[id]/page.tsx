import { getGroupById } from "@/lib/data";
import TaskItem from "@/components/TaskItem";
import { notFound } from "next/navigation";

export default async function GroupPage({params,}: {params: Promise<{ id: string }>;}) {
  const { id } = await params;
  const group = getGroupById(id);

  if (!group) {
        notFound();
    }

  function getTasks() {
    return group?.tasks ?? [];
  }

  return (
    <div>
      <h1>{group?.name}</h1>
      <h2>{group?.subject}</h2>
      <h3>{group?.memberCount}</h3>

      <ul>
        {getTasks().map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}