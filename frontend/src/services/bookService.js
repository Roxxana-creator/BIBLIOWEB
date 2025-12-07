import axios from "axios";

const API = "http://localhost:4000/api/books";

export const createBook = async (data) => {
  return axios.post(API, data);
};
