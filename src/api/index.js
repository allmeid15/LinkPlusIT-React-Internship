import axios from "axios";
import React from "react";

export const createHttpClient = (baseURL) => {
  return axios.create({ baseURL });
};