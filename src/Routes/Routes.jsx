import { createBrowserRouter } from "react-router";
import Layout from "../Layout/Layout";
import Home from "../Pages/Home";
import About from "../Pages/About";
import Contact from "../Pages/Contact";
import Login from "../Component/Login/Login";
import Registration from "../Component/Registration/Registration";

const router = createBrowserRouter([
  {
    path:"/",
    Component:Layout,
    children:[
      {
        path:"/",
        Component:Home,
      },
      {
        path:"about",
        Component:About,
      },
      {
        path:"contact",
        Component:Contact,
      },
      {
        path:"login",
        Component:Login,
      },
      {
        path:"registration",
        Component:Registration,
      }
    ]
  }
]);
export default router;