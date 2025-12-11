import { Link } from "react-router-dom";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SignupPage.css";

const SignupPage = () => {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [password,setPassword] = useState("");
  const [confirmpassword,setConfirmpasword] = useState("");
  const [role,setRole]=useState("user");


const navigate = useNavigate();

const handleChangeName = (e) => {
    setName(e.target.value);
    console.log(name);
  };
 const handleChangeemail =(e) =>{
  setEmail(e.target.value);
 }

const handleChangephone =(e) =>{
  setPhone(e.target.value);
 }
 const handleChangepassword = (e)=>{
   setPassword(e.target.value);
 }
  const handleChangeconfirmpassword = (e)=>{
   setConfirmpasword(e.target.value);
 }
  const handleChangerole = (e)=>{
   setRole(e.target.value);
 }
 

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmpassword) {
      alert("Passwords do not match!");
      return;
    }
    addUser(name,email,phone,password,role);
    alert("Account created successfully! You can now log in.");
    navigate("/");
  };


        const addUser = async (name,email,phone,password,role) => {
        try{
            const response = await fetch("http://localhost:4000/signup",{
                method: 'POST',
                headers:{'Content-Type': 'application/json'},
                body:JSON.stringify({ name,email,phone,password,role})
            })
            // console.log(response);
            if(response.ok){
                const newUser = await response.json();
                   console.log("Signup success:", newUser);
            }else{
                console.error('Failed to add User');
            }
        }catch(error){
            console.error('Error adding User:',error);
        }
    };
  return (
    <div className="signup-container">
      <div className="signup-image"></div>
      <div className="signup-form-section">
        <h2>Create an account</h2>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            type="text"
            id = "name"
            name="name"
            placeholder="Full Name"
            value={name}
            onChange={handleChangeName}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={handleChangeemail}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={phone}
            onChange={handleChangephone}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={password}
            onChange={handleChangepassword}
          />

          <input
            type="password"
            name="confirmpassword"
            placeholder="Confirm your password"
            value={confirmpassword}
            onChange={handleChangeconfirmpassword}
          />

          <select name="role" value={role} onChange={handleChangerole}>
            <option value="user">General User</option>
            <option value="admin">Admin</option>
          </select>



          <button type="submit" className="create-acc-btn">
            Create account
          </button>

          <div className="signin-link">
            Already have an account? <Link to ="/">Log in</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;