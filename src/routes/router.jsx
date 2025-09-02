import React from "react";
import { createBrowserRouter, Navigate } from "react-router";
import HomeLayout from "../layouts/HomeLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        index: true,
        path: "",
        element: <Navigate to="/category/01" replace />,
      },
      { path: "category/:id", element: <h1>This the category layout</h1> },
    ],
  },
  {
    path: "/news",
    element: <h1>This the news layout</h1>,
  },
  {
    path: "/auth",
    element: <h1>This the login layout</h1>,
  },
  {
    path: "*",
    element: <h1>This the 404 layout</h1>,
  },
]);

export default router;
