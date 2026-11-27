import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout/Layout";
import NotFound from "./NotFound/NotFound";
import Home from "./Home/Home";
import About from "./About/About";
import Blog from "./Blog/Blog";
import Privacy from "./Privacy/Privacy";
import Terms from "./Terms/Terms";
import BlogDetails from "./BlogDetails/BlogDetails";

export default function App() {
  const Routes = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "blog", element: <Blog /> },
        { path: "blog/:slug", element: <BlogDetails /> },
        { path: "about", element: <About /> },
        { path: "privacy", element: <Privacy /> },
        { path: "terms", element: <Terms /> },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
  return (
    <div>
      <RouterProvider router={Routes} />
    </div>
  );
}
