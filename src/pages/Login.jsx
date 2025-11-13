import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {useAuth} from "../store/auth.jsx";
import {toast} from 'react-toastify';

export const Login = () => {

  const navigate = useNavigate();
  const {storeTokenInLS} = useAuth();

    const[user, setUser] = useState({
        email:"",
        password:"",
    });

    const handleInput = (e) => {
      console.log(e);
      let name = e.target.name;
      let value = e.target.value;

      setUser ({
        ...user,
        [name]:value,
      })
    }

    const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const res_data = await response.json();
      console.log("res from server", res_data);
      if (response.ok) {
        toast.success("login successful"); 
        storeTokenInLS(res_data.token);
        setUser({ username: "", email: "", phone: "", password: "" });
        navigate("/");
      }else{
        toast.error(res_data.extraDetails ? res_data.extraDetails : res_data.message);
      }
      console.log(response);
    } catch (error) {
      console.log("error occured during login", error);
    }
  };

  return (
    <>
      <section>
        <main>
          <div className="section-registration">
            <div className="container grid grid-two-cols ">
              <div className="login-image">
                <img
                  src="images\login.png"
                  alt="login page image"
                  width="500"
                  height="500"
                />
              </div>
              <br />
              <div className="registration-form">
                <h1 className="main-heading mb-3">login form</h1>
                <br />

                <form onSubmit={handleSubmit}>
                  
                  <div>
                    <label htmlFor="email">email</label>
                    <input 
                       type="email" 
                       name="email" 
                       placeholder="test01@gmail.com" 
                       id="email"
                       required
                       autoComplete="off"
                       value={user.email}
                       onChange={handleInput}
                    />
                  </div>
                  <div>
                    <label htmlFor="password">password</label>
                    <input 
                       type="password" 
                       name="password" 
                       placeholder="password" 
                       id="password"
                       required
                       autoComplete="off"
                       value={user.password}
                       onChange={handleInput}
                    />
                  </div>
                  <br />
                  <button type="submit" className="btn btn-submit">Login</button>
                </form>
              </div>
              {/* <form onSubmit={handleSubmit}>
                <h1 className="main-heading mb-3">login form</h1>
                <div>
                  <label htmlFor="password">email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="test01@gmail.com"
                    id="email"
                    required
                    autoComplete="off"
                    value={user.username}
                    onChange={handleInput}
                  />
                </div>
                <div>
                  <label htmlFor="password">password</label>
                    <input 
                       type="password" 
                       name="password" 
                       placeholder="password" 
                       id="password"
                       required
                       autoComplete="off"
                       value={user.password}
                       onChange={handleInput}
                    />
                </div>
                <br />
                <button >Login</button>
              </form> */}
            </div>
          </div>
        </main>
      </section>
    </>
  );
};
