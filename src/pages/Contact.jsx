import { useState } from "react";
import {useAuth} from "../store/auth";
import {toast} from "react-toastify";

export const Contact = () => {
  const [contact, setContact] = useState({
    username: "",
    email: "",
    message: "",
  });

  const [userData, setUserData ] = useState(true);
  const {storeTokenInLS} = useAuth(); 

  const { user } = useAuth();

  if(userData && user){
    setContact({
      username: user.username,
      email: user.email,
      message: "",
    });

    setUserData(false);
  }

  const handleInput = (e) => {
    console.log(e);
    let name = e.target.name;
    let value = e.target.value;

    setContact({
      ...contact,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/form/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contact),
      });
      
      if(response.ok){
        const res_data = await response.json();
        console.log("res from server", res_data);
        storeTokenInLS(res_data.token);
        setContact({ username: "", email: "", message: "" });
        toast.success("Message sent successfully");
        setContact({ message: "" });
      }

      

    } catch (error) {
      console.log("error occured during contact form submission", error);
    }
  };

  return (
    <>
      <section className="section-content">
        <div className="contact-content container">
          <h2 className="section-heading">Get in Touch</h2>
        </div>

        {/*contact form main*/}

        <div className="container grid grid-two-cols">
          <div className="contact-imag">
            <img src="/images/support.png" alt="" width="500" height="500" />
          </div>
          <section className="section-form">
            <form onSubmit={handleSubmit}>
              <h1 className="main-heading mb-3">Contact</h1>
              <div>
                <label htmlFor="text">username</label>
                <input
                className="anshul"
                  type="username"
                  name="username"
                  placeholder="username"
                  id="username"
                  required
                  autoComplete="off"
                  value={contact.username}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="email">email</label>
                <input
                className="anshul"
                  type="email"
                  name="email"
                  placeholder="email"
                  id="email"
                  required
                  autoComplete="off"
                  value={contact.email}
                  onChange={handleInput}
                />
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                className="meassage"
                  name="message"
                  id="message"
                  autoComplete="off"
                  value={contact.message}
                  onChange={handleInput}
                  cols="30"
                  rows="10"
                ></textarea>
              </div>
              <br />
              <button className="btn" type="submit">Submit</button>
            </form>
          </section>
        </div>

        <section className="mb-3">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47117.45274414793!2d80.94506381193385!3d26.869162472037907!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfce3d3c9cc13%3A0xe7e19fc02b7f0b01!2sWave%20Mall%20Lucknow!5e1!3m2!1sen!2sin!4v1762233541233!5m2!1sen!2sin"
            width="100%"
            height="350"
            // style="border:0;"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </section>
      </section>
    </>
  );
};
