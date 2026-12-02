import axios from 'axios';
axios.defaults.baseURL = process.env.REACT_APP_API_URL;
setAuthorizationBearer();

function saveAccessToken(authResult) {
  localStorage.setItem("access_token", authResult.token);
  setAuthorizationBearer();
}

function setAuthorizationBearer() {
  const accessToken = localStorage.getItem("access_token");
  if (accessToken) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
  }
}

axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(error.response?.data ?? error.message);
if (error.response?.status === 401 && window.location.pathname !== "/login") {
      localStorage.removeItem("access_token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default {
  getTasks: async () => {
    const result = await axios.get(`/items`)    
    return result.data;
  },

  addTask: async(name)=>{
   const result = await axios.post(`/items`, { name: name, isComplete: false })    
    return result.data.name;
  },

  setCompleted: async(id, isComplete)=>{
await axios.put(`/items/${id}`, { isComplete: isComplete });    return {};
  },

  deleteTask:async(id)=>{
   await axios.delete(`/items/${id}`)
  },

  logout: () => {
    localStorage.removeItem("access_token");
    delete axios.defaults.headers.common["Authorization"];
  },

  register: async (username, password) => {
    const res = await axios.post("/register", { username, password });
    return res.data;
  },

  login: async (username, password) => {
    const res = await axios.post("/login", { username, password });
    saveAccessToken(res.data);
  },


};
