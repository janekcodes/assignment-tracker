import { Link, createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { Spinner } from "#/components/spinner";
import { authClient } from "#/lib/auth-client";
import { getUser } from "#/lib/get-user";

export const Route = createFileRoute("/_public/login")({
  beforeLoad: async () => {
    const user = await getUser();
    if (user) {
      throw redirect({ to: "/dashboard" });
    }
  },
  component: LoginPage,
});

const inputClass =
  "block w-full border border-neutral-300 dark:border-neutral-700 px-3 py-2 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 rounded-md";

function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const { error } = await authClient.signIn.email({ email, password });
    if (error) {
      setError(error.message ?? "Login failed");
      setPending(false);
      return;
    }
    // Kick off running beforeLoad once more to do the redirect
    await router.invalidate();
  }

  async function onGithubSignIn() {
    await authClient.signIn.social({ provider: "github", callbackURL: "/dashboard" });
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950 dark:to-neutral-950 flex items-center justify-center">
      <form onSubmit={onSubmit} className="p-8 max-w-md w-full space-y-3">
        <h1 className="text-4xl font-bold text-indigo-600">Login</h1>
        <input
          className={inputClass}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className={inputClass}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          disabled={pending}
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"
        >
          {pending && <Spinner />}
          Sign in
        </button>

        <button
          type="button"
          onClick={() => void onGithubSignIn()}
          className="w-full rounded-md border border-neutral-300 dark:border-neutral-700 px-4 py-2 font-medium text-neutral-900 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 flex items-center justify-center gap-2"
        >
          Continue with GitHub
        </button>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <p className="text-sm text-neutral-700 dark:text-neutral-300">
          No account?{" "}
          <Link to="/register" className="text-indigo-600 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
