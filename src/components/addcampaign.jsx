import React, { useState } from "react";
import { useParams,Link,useNavigate }  from "react-router-dom";
import axiosInstance from './axiosInstance';
import Sidebar from "../components/Sidebar";
import Profileheader from "../components/Profileheader";

const Addcompaign=()=>{
const navigate = useNavigate();

const {http} = axiosInstance();
 const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    audience: "",
    budget: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => {
      const newErrors = validateForm(formData);
        setErrors(newErrors);
 if (Object.keys(newErrors).length === 0) {
    setStep(step + 1);
 }
  };
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
      e.preventDefault();
      http.post('send-campaign', formData)
      .then((res)=>{
      console.log(res.data);
      alert("Campaign Created Successfully!");
navigate('/campaign-list');
      })
  };



const validateForm = (data) => {
const errors = {};
if (!data.name.trim()) {  errors.name = 'Name is required'; }
if (!data.type.trim()) {  errors.type = 'Type is required'; }
/* if (!data.audience.trim()) {  errors.audience = 'audience is required'; }
if (!data.budget.trim()) {  errors.budget = 'budget is required'; } */
return errors;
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
					 <div className="p-6 bg-white-100 min-h-screen"  style={{width:'600px'}}>
      <h1 className="text-2xl font-semibold mb-6">Add Campaign</h1>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <>
            <label>Campaign Name</label>
            <input
              type="text"
              name="name"

              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.name}
              onChange={handleChange}
              required
            />
{errors.name && <p style={{color: "red", fontSize: "15px"}}>{errors.name}</p>}
            <label>Campaign Type</label>
            <select
              name="type"
              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="SMS">SMS</option>
              <option value="Email">Email</option>
              <option value="WhatsApp">WhatsApp</option>
            </select>
{errors.type && <p style={{color: "red", fontSize: "15px"}}>{errors.type}</p>}
            <button type="button" onClick={nextStep} className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" style={{marginTop:'20px'}}>
              Next
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <label>Target Audience</label>
            <input
              type="text"
              name="audience"
              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.audience}
              onChange={handleChange}
              required
            />
{errors.audience && <p style={{color: "red", fontSize: "15px"}}>{errors.audience}</p>}
            <label>Budget</label>
            <input
              type="number"
              name="budget"
              className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.budget}
              onChange={handleChange}
              required
            />
{errors.budget && <p style={{color: "red", fontSize: "15px"}}>{errors.budget}</p>}
            <div style={styles.buttons} >
              <button type="button" onClick={prevStep} className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" style={{width:'300px',marginRight:'10px'}}>
                Back
              </button>
              <button type="button" onClick={nextStep} className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" style={{width:'300px'}}>
                Next
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h4>Review Campaign</h4>
            <p><b>Name:</b> {formData.name}</p>
            <p><b>Type:</b> {formData.type}</p>
            <p><b>Audience:</b> {formData.audience}</p>
            <p><b>Budget:</b> ${formData.budget}</p>

            <div style={styles.buttons}>
              <button type="button" onClick={prevStep} className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" style={{width:'300px',marginRight:'10px'}}>
                Back
              </button>
              <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500" style={{width:'300px'}}>
                Create Campaign
              </button>
            </div>
          </>
        )}
      </form>


    </div>
				  </div>
				</div>
			</div>
		</div>
	</div>
</div>

)

       }

const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between",
    marginTop:'20px',
  },
};

       export default Addcompaign;

