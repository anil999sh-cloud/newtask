import axios from 'axios';


export default function axiosInstance(){
const http = axios.create({


        //baseURL: 'http://127.0.0.1:8000/api/',  // call api from sgpr

 baseURL: 'https://trendyhide.com/dev/api/api/',  // call api from sgpr
    headers: {
        'Content-Type': 'application/json'
    }
});
return{
  http
}
}


