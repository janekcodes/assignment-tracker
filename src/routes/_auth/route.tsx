import { Outlet, createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { Spinner } from "#/components/spinner";
import { authClient } from "#/lib/auth-client";
import { getUser } from "#/lib/get-user";

export const Route = createFileRoute("/_auth")({
  beforeLoad: async () => {
    const user = await getUser();
    if (!user) {
      throw redirect({ to: "/login" });
    }
    return { user };
  },
  component: AuthLayout,
});

// 🚀 Note to class: The layout below will be applied to ALL _auth'd pages
function AuthLayout() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onSignOut() {
    setPending(true);
    await authClient.signOut();
    // router.invalidate triggers calling beforeLoad again -> redirect to login page
    await router.invalidate();
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950 dark:to-neutral-950 flex justify-center">
      <div className="w-full max-w-md">
        <header className="flex items-center justify-between p-4 border-b border-indigo-200 dark:border-indigo-900">
          <span className="font-bold text-indigo-600 text-lg">Assignment Tracker</span>
          <button
            onClick={() => void onSignOut()}
            disabled={pending}
            className="rounded-md border border-indigo-600 px-3 py-1.5 text-indigo-600 font-medium hover:bg-indigo-600 hover:text-white transition-colors flex items-center gap-2"
          >
            {pending && <Spinner />}
            Log out
          </button>
        </header>
        <Outlet />
      </div>
    </div>
  );
}
