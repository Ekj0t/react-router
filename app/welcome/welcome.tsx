import { Form } from "react-router";

type WelcomeProps = {
  actionData?: { success?: boolean; message?: string };
  isSubmitting?: boolean;
};

export function Welcome({ actionData, isSubmitting = false }: WelcomeProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Welcome
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Create your account</h1>
          <p className="mt-2 text-sm text-slate-600">
            Sign up below.
          </p>
        </header>

        {actionData?.message ? (
          <div
            className={`mt-6 rounded-xl px-4 py-3 text-sm ${
              actionData.success
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {actionData.message}
          </div>
        ) : null}

        <Form method="post" className="mt-6 space-y-4">
          <div>
            <label htmlFor="username" className="mb-1 block text-sm font-medium text-slate-700">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-black outline-none ring-0 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-black outline-none ring-0 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create a password"
              required
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-black outline-none ring-0 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </button>
        </Form>
      </div>
    </main>
  );
}


