import API from "./client";
export const login = (email, password) =>
  API.post("/login", { email, password });

export const getCustomer = () =>
  API.get("/getCustomer");

export const addCustomer = (fname,email,phone,city,spec_area) =>
  API.post("/saveCustomer", {fname,email,phone,city,spec_area });
