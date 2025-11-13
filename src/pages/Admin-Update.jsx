import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../store/auth";
import { useState } from "react";
import {toast} from 'react-toastify';
import { useNavigate } from "react-router-dom";
import "./Admin-Update.css";

export const AdminUpdate = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const navigate = useNavigate();

  const params = useParams();
  console.log("params single user:", params);
  const { authorizationToken } = useAuth();

  //get single user data

  const getSingleUserData = async () => {
  try {
    const response = await fetch(
      `http://localhost:5000/api/admin/users/${params.id}`,
      {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      }
    );

    const userData = await response.json();
    console.log("THIS IS THE RAW DATA:", userData);
    setData({
      username: userData.data.username,
      email: userData.data.email,
      phone: userData.data.phone,
    });
  } catch (error) {
    console.log(error);
  }
};


  useEffect(() => {
    getSingleUserData();
  }, []);

  const handleInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    setData({
      ...data,
      [name]: value,
    });
  };

  // to update the data dynamically
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/users/update/${params.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: authorizationToken,
          },
          body: JSON.stringify(data),
        }
      );
      if(response.ok){
        toast.success("Updated Successfully");
        navigate("/admin/users");
      }else{
        toast.error("Not Updated. Error Occured.")
      }
    } catch (error) {
        console.log(error);
    }
  };

  return (
    <section className="section-contact">
      <div className="contact-contact container">
        <h1 className="main-heading">Update User Data</h1>
      </div>
      {/*contact page main */}
      <div className="container grid grid-two-cols">
        {/*contact form content actual */}
        <section className="section-form">
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username">username</label>
              <input
                type="text"
                name="username"
                id="username"
                autoComplete="off"
                value={data.username}
                onChange={handleInput}
                required
              />
            </div>
            <div>
              <label htmlFor="email">email</label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="off"
                value={data.email}
                onChange={handleInput}
                required
              />
            </div>
            <div>
              <label htmlFor="phone">phone</label>
              <input
                type="phone"
                name="phone"
                placeholder="phone"
                id="phone"
                required
                autoComplete="off"
                value={data.phone}
                onChange={handleInput}
              />
            </div>
            <div>
              <button type="submit">Update</button>
            </div>
          </form>
        </section>
      </div>
    </section>
  );
};
