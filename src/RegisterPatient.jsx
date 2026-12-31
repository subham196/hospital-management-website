import { useState } from "react";
import "./RegisterPatient.css";

const EMPTY = {
  name: "",
  dob: "",
  gender: "",
  phone: "",
  bloodGroup: "",
  emergencyPhone: "",
  address: "",
};
const GENDERS = ["Male", "Female", "Other"];
const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function RegisterPatient({ onCancel }) {
  const [form, setForm] = useState(EMPTY);
  const [message, setMessage] = useState("");
  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setMessage("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const patient = { ...form, name: form.name.trim() };
    console.log(patient); // baad mein yahan backend API call aayegi
    setMessage(
      `Details taken for ${patient.name}. Not saved to a database yet.`
    );
    setForm(EMPTY);
  }

  return (
    <div className="register-patient">
      <h2>Register patient</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Full name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            pattern=".*\S.*"
            required
          />
        </label>
        <label>
          Date of birth
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
            max={today}
            required
          />
        </label>
        <label>
          Gender
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            {GENDERS.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label>
          Mobile number
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            title="Enter a 10-digit mobile number"
            required
          />
        </label>
        <label>
          Blood group (optional)
          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
          >
            <option value="">Not known</option>
            {BLOOD_GROUPS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
        <label>
          Emergency contact (optional)
          <input
            type="tel"
            name="emergencyPhone"
            value={form.emergencyPhone}
            onChange={handleChange}
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            title="Enter a 10-digit mobile number"
          />
        </label>
        <label className="full-width">
          Address
          <textarea
            name="address"
            rows="3"
            value={form.address}
            onChange={handleChange}
          />
        </label>

        <div className="form-buttons full-width">
          <button type="submit">Register patient</button>
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
