import axios from 'axios';

const API = axios.create({
  baseURL: 'https://ecommerce-app-p3it.onrender.com/api', 
});

export default API;

