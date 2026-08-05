import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import Animals from "../pages/Animals";
import Tickets from "../pages/Tickets";
import About from "../pages/About";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "animals",
        element: <Animals />,
      },
      {
        path: "tickets",
        element: <Tickets />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);
