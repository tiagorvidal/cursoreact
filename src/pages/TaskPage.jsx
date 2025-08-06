import { ChevronLeftIcon } from "lucide-react";
import { useSearchParams } from "react-router-dom";

function TaskPage() {
  const [searchParams] = useSearchParams();
  const taskId = searchParams.get("taskId");
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  return (
    <div className="w-full h-screen flex p-6 justify-center bg-slate-500">
      <div className="w-[500px] space-y-4">
        <div className="flex justify-center relative">
          <button
            onClick={() => window.history.back()}
            className="absolute left-0 bg-slate-400 p-2 rounded-md text-white"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-3xl text-slate-100 text-center font-bold">
            Task Details
          </h1>
        </div>

        <div className="p-6 bg-slate-400 rounded-md shadow text-left">
          <p className="text-slate-200">Task ID: {taskId}</p>
          <p className="text-slate-200">Title: {title}</p>
          <p className="text-slate-200">Description: {description}</p>
        </div>
      </div>
    </div>
  );
}
export default TaskPage;
