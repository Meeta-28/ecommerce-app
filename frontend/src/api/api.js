import axios from 'axios';

const API = axios.create({
  baseURL: 'https://ecommerce-app-3-uh20.onrender.com/api', 
});

export default API;

