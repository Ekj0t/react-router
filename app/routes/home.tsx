import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { useActionData, useNavigation } from "react-router";
import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Sign Up" },
    { name: "description", content: "Create an account with a local JSON-backed signup form." },
  ];
}

const usersFilePath = path.join(process.cwd(), "app", "welcome", "users.json");

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  if (!username || !email || !password) {
    return { success: false, message: "Please fill in all fields." };
  }

  const existingUsers = JSON.parse(
    await readFile(usersFilePath, "utf-8"),
  ) as Array<Record<string, string>>;

  existingUsers.push({ username, email, password });
  await writeFile(usersFilePath, JSON.stringify(existingUsers, null, 2), "utf-8");

  return {
    success: true,
    message: `Thanks ${username}! Your account was saved locally.`,
  };
}

export default function Home() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();

  return (
    <Welcome
      actionData={actionData}
      isSubmitting={navigation.state === "submitting"}
    />
  );
}
