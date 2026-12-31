// import './App.css'
// import Login from './Login'

// function App() {
//   return (
//     <>
//       <Login />
     
//     </>
//   )
// }

// export default App
import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Reception from "./reception";
import Doctor from "./doctor";
import Admin from "./admin";
import Lab from "./lab";

const page = (name) => <h1>{name} dashboard</h1>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/admin" element={<Admin/>} />
      <Route path="/doctor" element={<Doctor/>} />
      <Route path="/reception" element={<Reception />} />
      <Route path="/pharmacy" element={page("Pharmacist")} />
      <Route path="/lab" element={<Lab/>} />
      <Route path="/patient" element={page("Patient")} />
    </Routes>
  );
}