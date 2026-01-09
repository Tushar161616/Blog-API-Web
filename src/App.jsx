import React from "react";
// import Navbar from "./components/Navbar";
import {createBrowserRouter,RouterProvider} from "react-router-dom";
import Home from "./components/Home";
import Form from "./components/Form";
import AppLayout from "./components/AppLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout/>,
    children: [
       {
        path : "/",
        element : <Home/>,
      },
       {
        path : "form",
        element : <Form/>,
      },
    ]
  },
 
])

const App = () =>{

  return(
    <div>
      <RouterProvider router={router}></RouterProvider>
   

    </div>
  )
}

export default App;