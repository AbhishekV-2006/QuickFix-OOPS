import Constants from 'expo-constants';


const LOCAL_IP = 'your_IP_address_here'; // Replace with your local IP address

export const API_URL = __DEV__ 
  ? `http://${LOCAL_IP}:5000/api`
  : 'https://your-production-api.com/api';

export const SOCKET_URL = __DEV__
  ? `http://${LOCAL_IP}:5000`
  : 'https://your-production-api.com';

export const config = {
  apiUrl: API_URL,
  socketUrl: SOCKET_URL,
  timeout: 10000,
};
