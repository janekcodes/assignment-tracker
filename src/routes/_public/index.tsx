import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/")({ component: Landing });

function Landing() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950 dark:to-neutral-950 flex items-center justify-center">
      <main className="p-8 max-w-md space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-indigo-600">Assignment Tracker</h1>
          <p className="text-lg text-neutral-700 dark:text-neutral-300">
            Keep track of all your assignment deadlines in one place, so nothing
            slips through the cracks.
          </p>
        </div>

        <ul className="list-disc pl-5 space-y-1 text-neutral-700 dark:text-neutral-300">
          <li>Add assignments with due dates</li>
          <li>See what's due next at a glance</li>
          <li>Check things off as you finish them</li>
          <li>Stay ahead of every deadline</li>
        </ul>

        <div className="flex gap-3">
          <Link
            to="/register"
            className="rounded-md bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700"
          >
            Sign up
          </Link>
          <Link
            to="/login"
            className="rounded-md border border-indigo-600 px-4 py-2 text-indigo-600 font-medium hover:bg-indigo-50 dark:hover:bg-indigo-950"
          >
            Log in
          </Link>
        </div>
      </main>
    </div>
  );
}