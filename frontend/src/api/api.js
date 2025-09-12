import axios from 'axios';

const API = axios.create({
  baseURL: 'https://ecommerce-app-2-jrk4.onrender.com/api', 
});

export default API;

