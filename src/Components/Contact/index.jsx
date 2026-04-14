import React, { useState } from 'react';
import './index.css';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    // 🔥 Loading popup
    Swal.fire({
      title: "Sending...",
      text: "Please wait",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    const formData = new FormData(event.target);
    formData.append("access_key", "80c44fb1-6801-4c42-abb8-f1250c3dfd11");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        Swal.fire({
          title: "Success!",
          text: "Your message has been sent successfully!",
          icon: "success",
          confirmButtonColor: "#00c3ff"
        });

        event.target.reset(); // clear form
        setResult("");
      } else {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong!",
          icon: "error"
        });
      }

    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Network error. Try again.",
        icon: "error"
      });
    }
  };

  return (
    <section className="contact">
      <form onSubmit={onSubmit}>
        <h2>Contact Form</h2>

        <div className="input-box">
          <label>Full Name</label>
          <input 
            type="text" 
            className="field" 
            placeholder="Enter your name" 
            name="name"
            required 
          />
        </div>

        <div className="input-box">
          <label>Email Address</label>
          <input 
            type="email" 
            className="field" 
            placeholder="Enter your email" 
            name="email"
            required 
          />
        </div>

        <div className="input-box">
          <label>Your Message</label>
          <textarea 
            className="field" 
            placeholder="Enter your message" 
            name="message"
            required
          ></textarea>
        </div>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;