import { createBrowserRouter } from "react-router";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Activities from "./pages/Activities";
import Students from "./pages/Students";
import Apply from "./pages/Apply";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "activities", Component: Activities },
      { path: "students", Component: Students },
      { path: "apply", Component: Apply },
      { path: "contact", Component: Contact },
      { path: "*", Component: Home },
    ],
  },
]);
