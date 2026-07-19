import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

import { Spinner } from "#/components/spinner";
import { createAssignment, editAssignment, deleteAssignment, getAssignments } from "#/lib/assignments";

export const Route = createFileRoute("/_auth/dashboard")({
  loader: async ({ context }) => {
    const assignments = await getAssignments();
    return { user: context.user, assignments };
  },
  component: Dashboard,
});

const inputClass =
  "block w-full border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 rounded-md";

function Dashboard() {
  const { user, assignments } = Route.useLoaderData();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [pending, setPending] = useState(false);

  //TODO: need to add state for edit function
  const [editingId, setEditingId] = useState<number | null>(null);
  const [originalTitle, setOriginalTitle] = useState("");
  const [originalDueDate, setOriginalDueDate] = useState("");

  function toDatetimeLocalValue(date: string | Date) {
    const d = new Date(date);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function isDueSoon(dueDate: string | Date) {
    const diffMs = new Date(dueDate).getTime() - Date.now();
    return diffMs > 0 && diffMs <= 24 * 60 * 60 * 1000;
  }

  function startEditing(assignment: { id: number; title: string; dueDate: string | Date }) {
    const formatted = toDatetimeLocalValue(assignment.dueDate);
    setEditingId(assignment.id);
    setTitle(assignment.title);
    setDueDate(formatted);
    setOriginalTitle(assignment.title);
    setOriginalDueDate(formatted);
  }

  //TODO: helper variables 
  const isEditing = editingId !== null;
  const isDirty = title !== originalTitle || dueDate !== originalDueDate;
  const canSubmit = isEditing ? isDirty : true;



  async function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    setPending(true);

    if (isEditing) {
      await editAssignment({ data: { id: editingId, title, dueDate } });
    } else {
      await createAssignment({ data: { title, dueDate } });
    }

    setTitle("");
    setDueDate("");
    setEditingId(null);
    setOriginalTitle("");
    setOriginalDueDate("");
    await router.invalidate(); //IMPORTANT LINE FOR REFRESH
    setPending(false);
  }

  async function onDelete(id: number) {
  await deleteAssignment({ data: { id } });
  await router.invalidate();
  }

  return (
    <div className="p-8 max-w-md space-y-6">
      <h1 className="text-4xl font-bold text-indigo-600">Welcome, {user.name}</h1>

      <form onSubmit={onSubmit} className="space-y-3">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">New assignment</h2>
        <input
          className={inputClass}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          className={inputClass}
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <button
  disabled={pending || !canSubmit}
  className="rounded-md bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
          {pending && <Spinner />}
          {isEditing ? "Update Assignment" : "Add assignment"}
        </button>
      </form>

      <section className="space-y-2">
        <h2 className="text-2xl font-semibold text-neutral-900 dark:text-white">Your assignments</h2>
        {assignments.length === 0 ? (
          <p className="text-neutral-700 dark:text-neutral-300">No assignments yet.</p>
        ) : (
          <ul className="space-y-1">
  {assignments.map((a) => (
    <li
      key={a.id}
      className="border-b border-neutral-200 dark:border-neutral-800 py-1 flex justify-between items-center"
    >
      <span className="font-medium text-neutral-900 dark:text-white">
        {a.title} — due{" "}
        <span className={isDueSoon(a.dueDate) ? "text-red-600" : ""}>
          {new Date(a.dueDate).toLocaleString()}
        </span>
      </span>

      <button onClick={() => onDelete(a.id)} aria-label="Delete assignment" className="text-neutral-700 dark:text-neutral-300 hover:text-red-600">
        <FaTrash />
      </button>

      <button onClick={() => startEditing(a)} aria-label="Edit assignment" className="text-neutral-700 dark:text-neutral-300 hover:text-indigo-600">
        <FaEdit />
      </button>
    </li>
  ))}
</ul>
        )}
      </section>
    </div>
  );
}
