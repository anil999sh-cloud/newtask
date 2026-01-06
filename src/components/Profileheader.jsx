 import React, { useState, useEffect } from "react";
 import {BrowserRouter as Router, Routes,Route,Link,useNavigate} from 'react-router-dom';
 import Cookies from 'js-cookie';
 const Profileheader=()=>{
const name = localStorage.getItem('NAME');
const email = localStorage.getItem('EMAIL');
const mobile = localStorage.getItem('MOBILE');
    const navigate = useNavigate();
useEffect(() =>{
const TOKEN = localStorage.getItem('TOKEN'); // get localstorage

if(TOKEN=='' || TOKEN==null){ navigate('/'); }



},[])
     return(

<div className="row" >
        <div className="col-lg-6 col-md-9" >
            <div className="profile_page_info_top_left">
                <div className="profile_image">
                <img src="https://www.mobileandgadgets.co.uk/assets/frontend/images/user.gif" alt=""/>
            </div>
                <div className="profile_page_info_heading">Welcome! {name}</div>
                <div className="profile_page_info_text"><i className="fa fa-phone" aria-hidden="true"></i>{mobile}</div>
                <div className="profile_page_info_text"><i className="fa fa-envelope" aria-hidden="true"></i>{email}</div>
                                    </div>
        </div>

    </div>

  )
}

export default Profileheader;