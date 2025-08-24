import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import TaskAdd from "../pages/TaskAdd";
import ViewTask from "../pages/ViewTask";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
  },
  {
    path: "/addTask",
    element: <TaskAdd></TaskAdd>,
  },
  {
    path: "/viewTask",
    element: <ViewTask></ViewTask>,
  },
]);