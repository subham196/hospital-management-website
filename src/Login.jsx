
// import "./Login.css";
// import logo from "./assets/logo.png"; // change to your logo path
// import { useState } from "react";

// export default function Login() {
//   const [Id,setId]=useState("");
//   const [Password,setPassword]=useState("");
// function handelSubmit(e) {

// e.preventDefault();







// }
  





//   return (
//     <div className="login-page">
//       <div className="login-container1">
//         <img alt="login-logo" src={logo} className="login-logo" />

//         <div className="hospital-div">
//           <h2>Citycare Hospital</h2>
//           <p>Admin portal for managing staff, departments and hospital reports.</p>
//           <div className="divs"><h4>Staff and departments</h4></div>
//           <div className="divs"><h4>Reports and revenue summary</h4></div>
//           <div className="divs"><h4>Audit logs and access control</h4></div>
//         </div>

//         <p className="login-note">
//           Authorised staff only. All sign-ins are recorded.
//         </p>
//       </div>

//       <div className="login-container2">
//         <div className="login-form">
//           <h3>Log in</h3>
//           <p className="login-sub">Enter your staff credentials to continue.</p>

//           <form className="form-input">
//             <label htmlFor="emp-id">Employee id</label>
//             <input id="emp-id" className="id" type="text" placeholder="Enter Employee ID" value={Id}  onChange={(e)=>setId(e.target.value)}/>

//             <label htmlFor="emp-password">Password</label>
//             <input id="emp-password" className="emp-password" type="password" placeholder="Password" value={Password} onChange={(e)=>setPassword(e.target.value)}/>

//             <button type="submit" onSubmit={handelSubmit} className="login-btn" onClick={handelclick} >Log in</button>
//           </form>

//           <div className="login-divider"></div>
//           <a href="#" className="forgot">Forget Password</a>
//         </div>
//       </div>
//     </div>
//   );
// }
import "./Login.css";
import logo from "./assets/logo.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Temporary user data stored in the frontend.
// In a real application, this data should come from a secure backend API.
const users = [
  { id: "ADM001", password: "admin123", role: "admin" },
  { id: "DOC001", password: "doctor123", role: "doctor" },
  { id: "REC001", password: "recep123", role: "receptionist" },
  { id: "PHA001", password: "pharma123", role: "pharmacist" },
  { id: "LAB001", password: "lab123", role: "lab" },
  { id: "PAT001", password: "patient123", role: "patient" },
];

// Maps each user role to the dashboard route that should open after login.
const routes = {
  admin: "/admin",
  doctor: "/doctor",
  receptionist: "/reception",
  pharmacist: "/pharmacy",
  lab: "/lab",
  patient: "/patient",
};

export default function Login() {
  // These state variables control the form fields and store the login error.
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // useNavigate gives this component access to the application's URL routing.
  const navigate = useNavigate();

  function handleSubmit(e) {
    // Prevent the browser from refreshing the page when the form is submitted.
    e.preventDefault();

    // Search for a user whose ID and password both match the entered values.
    // find() returns the matching user object, or undefined if no match exists.
    const user = users.find((u) => u.id === id && u.password === password);

    if (!user) {
      // Show an error and stop the login function; do not navigate or save a role.
      setError("Invalid ID or password");
      return;
    }

    // Clear any previous error, save the user's role, and open their dashboard.
    setError("");
    localStorage.setItem("role", user.role);
    navigate(routes[user.role]);
  }

  return (
    <div className="login-page">
      {/* Left side: hospital branding and portal information. */}
      <div className="login-container1">
        <img alt="login-logo" src={logo} className="login-logo" />

        <div className="hospital-div">
          <h2>Citycare Hospital</h2>
          <p>
            Admin portal for managing staff, departments and hospital reports.
          </p>
          <div className="divs">
            <h4>Staff and departments</h4>
          </div>
          <div className="divs">
            <h4>Reports and revenue summary</h4>
          </div>
          <div className="divs">
            <h4>Audit logs and access control</h4>
          </div>
        </div>

        <p className="login-note">
          Authorised staff only. All sign-ins are recorded.
        </p>
      </div>

      {/* Right side: the login form. */}
      <div className="login-container2">
        <div className="login-form">
          <h3>Log in</h3>
          <p className="login-sub">Enter your staff credentials to continue.</p>

          {/* handleSubmit runs when the form is submitted, including Enter key presses. */}
          <form className="form-input" onSubmit={handleSubmit}>
            <label htmlFor="emp-id">Employee id</label>
            <input
              id="emp-id"
              className="id"
              type="text"
              placeholder="Enter Employee ID"
              // value and onChange turn this into a controlled React input.
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />

            <label htmlFor="emp-password">Password</label>
            <input
              id="emp-password"
              className="emp-password"
              type="password"
              placeholder="Password"
              // The onChange handler updates password state whenever the user types.
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {/* Render this paragraph only when the error state contains a message. */}
            {error && <p className="login-error">{error}</p>}

            {/* This button submits the surrounding form. */}
            <button type="submit" className="login-btn">
              Log in
            </button>
          </form>

          <div className="login-divider"></div>
          <a href="#" className="forgot">
            Forgot Password
          </a>
        </div>
      </div>
    </div>
  );
}