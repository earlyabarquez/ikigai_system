import React from "react";
import './Navbar.css'
import { Link } from "react-router-dom"
import { LuSquareMenu } from "react-icons/lu";
import { LuClipboardList } from "react-icons/lu";
import { LuLayoutDashboard } from "react-icons/lu";
import { LuHistory } from "react-icons/lu";
import { BsBarChart } from "react-icons/bs";
import { LuCalendarCheck2 } from "react-icons/lu";
import { MdOutlineTableBar } from "react-icons/md";

const Navbar = ({show}) => {
    
    return(
        <div className={show ? "side-navbar active" : "side-navbar"}>
            <ul>
                <li><Link to="/" ><LuSquareMenu />Menu</Link></li>
                <li><Link to="/orders" ><LuClipboardList />Orders</Link></li>
                <li><Link to="/tables"><MdOutlineTableBar />Tables</Link></li>
                <li><Link to="/reservations" ><LuCalendarCheck2 />Reservations</Link></li>
                <li><Link to="/dashboard" ><LuLayoutDashboard />Dashboard</Link></li>
                <li><Link to="/reports"><BsBarChart />Reports</Link></li>
                <li><Link to="/history" ><LuHistory />History</Link></li>
            </ul>
        </div>
    )
}

export default Navbar