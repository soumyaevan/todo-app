import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getData } from "../actions/todoAction";
import Todos from "@/components/todos";

const DashboardPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user) {
    redirect("/");
  }

  // Fetch todos server-side
  const todos = await getData();

  return (
    <>
      <div className="rounded shadow-md px-2 py-2">
        <h1 className="text-center text-2xl font-bold">Your ToDo(s)</h1>
        <Todos todos={todos} />
      </div>
    </>
  );
};

export default DashboardPage;
