import React, { useState } from "react";
import {BrowserRouter as Router, Routes,Route,Link,useNavigate} from 'react-router-dom';

import Sidebar from "../components/Sidebar";
import Profileheader from "../components/Profileheader";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const stats = [
  { title: "Users", value: 1200 },
  { title: "Revenue", value: "$85,000" },
  { title: "Orders", value: 320 },
  { title: "Growth", value: "12%" },
];

const salesData = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 300 },
  { name: "Mar", sales: 500 },
  { name: "Apr", sales: 700 },
  { name: "May", sales: 600 },
];

const profile=()=>{


	const handleLogout = () => {

        localStorage.setItem('USERID', '');
        localStorage.setItem('NAME', '');
        localStorage.setItem('TOKEN', '');

        navigate('/');

	  };

return(

 <div className="profile_page_container"  style={{display: "flex", justifyContent: "center",alignItems: "center"}}>
	<div className="container">

<div className="profile_page_info_section">
 <Profileheader />
</div>


<div className="row" style={{margin:'0 auto'}}>
<div className="col-lg-6 col-md-4" style={{float:'left',width:'20%'}}>
  <div className="new_profile_page_left_menu">
 <Sidebar />

  </div>
</div>
			<div className="col-lg-9 col-md-8"  style={{float:'left',width:'80%'}}>
				<div className="new_profile_page_right_content">

				  <div className="new_profile_page_right_content_inner table-responsive">
					 <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white p-5 rounded-xl shadow"
          >
            <p className="text-gray-500">{item.title}</p>
            <h2 className="text-2xl font-bold">{item.value}</h2>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Line Chart */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Monthly Sales</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#2563eb" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold mb-4">Orders Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
				  </div>
				</div>
			</div>
		</div>
	</div>
</div>

)

       }

       export default profile;

