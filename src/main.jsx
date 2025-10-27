import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import News from "./components/News.jsx";
import Notfound from "./components/Notfound.jsx";
import NewsDetail from "./components/NewsDetail.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <News />,
      },
      {
        path:"news/:id",
        element: <NewsDetail/>
      }
    ],
  },{
    path:"*",
    element: <Notfound/>
  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
