 import React, { useState, useEffect } from "react";
 import {BrowserRouter as Router, Routes,Route,Link,useNavigate} from 'react-router-dom';

 const Sidebar=()=>{


    const handleLogout = () => {

         localStorage.setItem('USERID', '');
         localStorage.setItem('NAME', '');
         localStorage.setItem('TOKEN', '');
         navigate('/login');

      };
     return(

 <div className="new_profile_page_left_menu_list">
      <ul>
    <li><Link to="/dashboard"><i className="fa fa-user" aria-hidden="true"></i> Dashboard</Link></li>
   <li><Link to="/add-campaign"><i className="fa fa-user" aria-hidden="true"></i>Add Campaign</Link></li>
   <li><Link to="/campaign-list"><i className="fa fa-user" aria-hidden="true"></i>Campaign List</Link></li>
    <li><Link to="/" onClick={handleLogout}><i className="fa fa-sign-out" aria-hidden="true"></i> Logout</Link></li>
      </ul>
    </div>


  )
}

export default Sidebar;