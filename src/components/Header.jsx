 import React, { useState, useEffect } from "react";
 import {BrowserRouter as Router, Routes,Route,Link,useNavigate} from 'react-router-dom';
 import Cookies from 'js-cookie';
 const Profileheader=()=>{


     return(

<div className="row" >
        <div className="col-lg-6 col-md-9" >
            <div className="profile_page_info_top_left">
                <div className="profile_image">
                <img src="https://www.mobileandgadgets.co.uk/assets/frontend/images/user.gif" alt=""/>
            </div>
                <div className="profile_page_info_heading">Welcome! test2</div>
                <div className="profile_page_info_text"><i className="fa fa-phone" aria-hidden="true"></i>09865222222</div>
                <div className="profile_page_info_text"><i className="fa fa-envelope" aria-hidden="true"></i>anilshah.jrtechnologies@gmail.com</div>
                                    </div>
        </div>

    </div>

  )
}

export default Profileheader;