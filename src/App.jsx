import { createBrowserRouter, RouterProvider, redirect } from "react-router-dom";
import { authProvider } from "./cookie/auth";
import LoginPage from "./Page/LoginPage";
import Dashboard from "./Page/Dashboard";

const router = createBrowserRouter([
  {
    path: "/",
    loader: () => {
      if (!authProvider.isAuthenticated()) {
        return redirect("/login");
      }
      return null;
    },
    element: <Dashboard />,
  },
  {
    path: "/login",
    loader: () => {
      if (authProvider.isAuthenticated()) {
        return redirect("/");
      }
      return null;
    },
    element: <LoginPage />,
  },
]);

// ต้องมีส่วนนี้เพื่อให้แอปแสดงผล
export default function App() {
  return <RouterProvider router={router} />;
}