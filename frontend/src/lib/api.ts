import axios from 'axios';
import { fetchAuthSession } from 'aws-amplify/auth';

const client = axios.create({
  // POINT TO NGINX (Relative path), NOT DIRECT PORT 3000
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

client.interceptors.request.use(
  async (config) => {
    try {
      const session = await fetchAuthSession();
      const token = session.tokens?.accessToken?.toString();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error("Error fetching auth token", error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default client;
