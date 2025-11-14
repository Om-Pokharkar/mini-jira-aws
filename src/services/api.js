//import axios from 'axios';
//import { Auth } from 'aws-amplify';
import { mockBugs } from './mockData';
/*
// This will be your API Gateway endpoint
const API_BASE_URL = 'https://your-api-gateway-url.execute-api.region.amazonaws.com/prod';

const getAuthToken = async () => {
  try {
    const session = await Auth.currentSession();
    return session.getIdToken().getJwtToken();
  } catch (error) {
    console.error('Error getting auth token:', error);
    return null;
  }
};
// Create an Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
apiClient.interceptors.request.use(async (config) => {
  const token = await getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API functions
export const getBugs = async () => {
  const response = await apiClient.get('/bugs');
  return response.data;
};

export const createBug = async (bugData) => {
  const response = await apiClient.post('/bugs', bugData);
  return response.data;
};

export const updateBug = async (bugId, updates) => {
  const response = await apiClient.put(`/bugs/${bugId}`, updates);
  return response.data;
};

export const assignBug = async (bugId, developer) => {
  const response = await apiClient.patch(`/bugs/${bugId}/assign`, { developer });
  return response.data;
};
*/


// Mock implementations for local development/testing

//import { getAuthToken, getCurrentUserEmail } from './auth';



// REPLACE THIS WITH YOUR ACTUAL API GATEWAY URL
const API_BASE_URL = 'https://glq7sccxz4.execute-api.ap-south-1.amazonaws.com/prod';

export const getBugs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/bugs`);
    if (!response.ok) throw new Error(`Failed to fetch bugs: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching bugs:', error);
    throw error;
  }
};

export const createBug = async (bugData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bugs`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bugData)
    });
    if (!response.ok) throw new Error(`Failed to create bug: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error creating bug:', error);
    throw error;
  }
};

export const updateBug = async (bugId, updates) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bugs/${bugId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error(`Failed to update bug: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error updating bug:', error);
    throw error;
  }
};

export const assignBug = async (bugId, developer) => {
  try {
    const response = await fetch(`${API_BASE_URL}/bugs/${bugId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ developer })
    });
    if (!response.ok) throw new Error(`Failed to assign bug: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error assigning bug:', error);
    throw error;
  }
};

export const getDevelopers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/developers`);
    if (!response.ok) throw new Error(`Failed to fetch developers: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching developers:', error);
    throw error;
  }
};