import { Outlet } from "react-router-dom";
import React from "react";
import Navbar from "./Navbar";

const AppLayout = () => {
    return(
        <div>
             <Navbar />
             <Outlet />
        </div>

       
        
    )
}

export default AppLayout;