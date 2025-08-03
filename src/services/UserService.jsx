import axios from "../customs/CustomAxios";

const fetchAllUsers = (page) => {
  return axios.get(`api/users?page=${page}`, {
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });
};

const deleteUser = (id) => {
  return axios.delete(`api/users/${id}`, {
    headers: {
      "x-api-key": "reqres-free-v1",
    },
  });
};

const AddNewUser = (name, job) => {
  return axios.post(
    `api/user`,
    { name, job },
    {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }
  );
};

const UpdateUser = (id, name, job) => {
  return axios.put(
    `api/users/${id}`,
    {
      name,
      job,
    },
    {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }
  );
};

const LoginUser = (email, password) => {
  return axios.post(
    `api/login`,
    { email, password },
    {
      headers: {
        "x-api-key": "reqres-free-v1",
      },
    }
  );
};
export { fetchAllUsers, deleteUser, UpdateUser, AddNewUser, LoginUser };
