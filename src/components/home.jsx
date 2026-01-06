import React, { useState } from "react";
import { useParams,Link,useNavigate }  from "react-router-dom";
import axiosInstance from './axiosInstance';
const home=()=>{
const navigate = useNavigate();

const {http} = axiosInstance();
//const [messageval, setMessage] = useState();



    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
const [errormsg,errorMsg] = useState([]);


const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validateForm(formData);
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
//console.log(formData);
            http.post('check-login', formData)
            .then((res)=>{
                console.log(res.data);
              if(res.data.status=="success"){
				localStorage.setItem('USERID', res.data.id);
				localStorage.setItem('NAME', res.data.name);
				localStorage.setItem('TOKEN', res.data.token);
                localStorage.setItem('EMAIL', res.data.email);
                localStorage.setItem('MOBILE', res.data.mobile);
			 	navigate('/dashboard');
			}else{

				errorMsg("Sorry Enter valid Email & Password!");
			}
            })

        } else {
            console.log(`Form submission failed due to validation errors.`); }
    };


const validateForm = (data) => {
const errors = {};
if (!data.email.trim()) {  errors.email = 'Email is required';
} else if (!/\S+@\S+\.\S+/.test(data.email)) { errors.email = 'Email is invalid';  }
if (!data.password.trim()) {  errors.password = 'Password is required'; }
return errors;
};


return(
<>
<section class="bg-gray-50 dark:bg-gray-900">
  <div class="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">

      <div class="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
          <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
            <div className="checkout_label qq" style={{color:"#ec1414ff"}}>{errormsg}</div>
              <h4 class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                  Sign in to your account
              </h4>
               <form onSubmit={handleSubmit} class="space-y-4 md:space-y-6">
                  <div>
                      <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                      <input type="email" name="email" id="email" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@company.com" onChange={handleChange} />
                       {errors.email && <p style={{color: "red", fontSize: "15px"}}>{errors.email}</p>}
                  </div>
                  <div>
                      <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Password</label>
                      <input type="password" name="password" id="password" placeholder="••••••••" class="bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" onChange={handleChange} />
                      {errors.password && <p style={{color: "red", fontSize: "15px"}}>{errors.password}</p>}
                  </div>

                  <button type="submit" class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-black hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>

              </form>
          </div>
      </div>
  </div>
</section>
</>
)

       }

       export default home;

