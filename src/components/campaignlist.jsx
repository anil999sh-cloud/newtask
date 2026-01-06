import { useState, useMemo,useEffect } from "react";
import { useParams,Link,useNavigate }  from "react-router-dom";
import axiosInstance from './axiosInstance';
import Sidebar from "../components/Sidebar";
import Profileheader from "../components/Profileheader";

const compaignlist=()=>{
  const {http} = axiosInstance();
  const [datalist, setPosts] = useState([]);
  useEffect(() =>{
  http.get('get-campaign')

        .then((result)=>{
            console.log(result.data);
            setPosts(result.data)
        })
      },[])


const data = [
  { id: 1, name: "Anil", email: "anil@gmail.com", role: "Admin" },
  { id: 2, name: "Rahul", email: "rahul@gmail.com", role: "User" },
  { id: 3, name: "Priya", email: "priya@gmail.com", role: "Manager" },
  { id: 4, name: "Amit", email: "amit@gmail.com", role: "User" },
  { id: 5, name: "Neha", email: "neha@gmail.com", role: "User" },
  { id: 6, name: "Suresh", email: "suresh@gmail.com", role: "Admin" },
];
const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const recordsPerPage = 4;

  // 🔍 Search Filter
  const filteredData = datalist.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.ctype.toLowerCase().includes(search.toLowerCase()) ||
    item.audience.toLowerCase().includes(search.toLowerCase()) ||
      item.budget.toLowerCase().includes(search.toLowerCase())
  );

  // 📄 Pagination
  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentRecords = filteredData.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredData.length / recordsPerPage);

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
<div className="p-6 bg-white-100 min-h-screen"  style={{width:'600px'}}>
<h1 className="text-2xl font-semibold mb-6"> Campaign List</h1>

      {/* Search */}
      <input
      style={{border:'solid 1px #ddd',padding:'5px'}}
        type="text"
        className="form-control mb-3"
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Table */}
 <table style={styles.table} cellPadding="10" cellSpacing="10" className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Type</th>
            <th>Audience</th>
            <th>Budget</th>
          </tr>
        </thead>
        <tbody>
          {currentRecords.length > 0 ? (
            currentRecords.map((item, index) => (
              <tr key={item.id}  style={{border:'solid 1px #ddd',padding:'10px'}}>
                <td>{indexOfFirst + index + 1}</td>
                <td>{item.name}</td>
                <td>{item.ctype}</td>
                <td>{item.audience}</td>
                 <td>${item.budget}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination */}
      <nav>
        <ul className="pagination" style={styles.pagination}>
          <li>Page</li>
          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${
                currentPage === i + 1 ? "active" : ""
              }`}
            >
              <a href="javascript:void(0)"

                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </a>
            </li>
          ))}
        </ul>
      </nav>


    </div>
				  </div>
				</div>
			</div>
		</div>
	</div>
</div>

)

       }


       export default compaignlist;

const styles = {
  filters: {
    display: "flex",
    gap: 10,
    marginBottom: 15,

  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    padding:"20px",
    fontSize:"18px",

  },
  pagination: {
    marginTop: 15,
    display: "flex",
    textAlign: "right",
    gap: 10,
    color:'green',
  },
};
