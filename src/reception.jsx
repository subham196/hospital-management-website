
import { useState } from "react";
import "./reception.css";
import logo from "./assets/logo.png";
import RegisterPatient from "./RegisterPatient";

const NAV = [
  "Dashboard",
  "Register patient",
  "Appointments",
  "Queue / Check-in",
  "Billing",
  "Admission and beds",
];
const STATUS_CLASS = {
  Waiting: "waiting",
  "In consultation": "consulting",
  "Not arrived": "absent",
};
const STATS = [
  { label: "Appointments today", value: 42 },
  { label: "Waiting in queue", value: 9 },
  { label: "New registrations", value: 14 },
  { label: "Pending bills", value: 6 },
];
const QUEUE = [
  {
    token: "A-014",
    name: "Ramesh Kumar",
    doctor: "Dr. Sharma",
    dept: "Cardiology",
    time: "10:30",
    status: "Waiting",
  },
  {
    token: "A-015",
    name: "Sunita Devi",
    doctor: "Dr. Verma",
    dept: "General Medicine",
    time: "10:45",
    status: "In consultation",
  },
  {
    token: "A-016",
    name: "Amit Singh",
    doctor: "Dr. Rao",
    dept: "Orthopaedics",
    time: "11:00",
    status: "Waiting",
  },
  {
    token: "A-017",
    name: "Priya Das",
    doctor: "Dr. Sharma",
    dept: "Cardiology",
    time: "11:15",
    status: "Not arrived",
  },
];
const ACTIONS = [
  { label: "New patient", page: "Register patient" },
  { label: "Book appointment", page: "Appointments" },
  { label: "Create bill", page: "Billing" },
  { label: "Allocate bed", page: "Admission and beds" },
];

const BEDS = [
  { type: "General", free: 12 },
  { type: "Private", free: 5 },
  { type: "ICU", free: 2 },
];

export default function Reception() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("Dashboard");

  return (
    <>
      <div className="reception-desk">
        <div className="left-panel">
          <div className="logo">
            <img src={logo} alt="" />
            <span>
              Citycare hospital<small>Reception</small>
            </span>
          </div>
          {NAV.map((item) => (
            <button
              key={item}
              className="left-panel-pages"
              onClick={() => {
                setPage(item);
              }}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="content">
          <header className="header">
            <h2>Citycare hospital </h2>
            <h1>Reception desk</h1>
            <form
              action=""
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <input
                type="search"
                className="search-input"
                placeholder="Search by name, phone or patient ID"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button
                type="button"
                className="search-button"
                onClick={() => {
                  setPage("Register patient");
                }}
              >
                register patient
              </button>
            </form>
          </header>

          <div className="recption-body">
            {page === "Dashboard" ? (
              <>
                <div className="reception-cards">
                  {STATS.map((item) => (
                    <div key={item.label} className="Stats-div">
                      <h2>{item.label}</h2>
                      <p>{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="reception-middle">
                  <div className="toady-queue">
                    <div className="queue-header">
                      <h2>toady queue</h2>
                      <button
                        className="viewall"
                        onClick={() => setPage("Appointments")}
                      >
                        {" "}
                        view all appointment{" "}
                      </button>
                    </div>

                    {QUEUE.map((items) => (
                      <div className="queue-details" key={items.token}>
                        <h3>
                          {items.token},{items.name}
                        </h3>
                        <p>
                          {items.doctor} ,{items.dept},{items.time}
                        </p>
                        <span>{items.status}</span>
                      </div>
                    ))}
                  </div>
                  <div className="quick-action">
                    <h3>quick action</h3>
                    {ACTIONS.map((items) => (
                      <button
                        className="actions button"
                        key={items.label}
                        onClick={() => {
                          setPage(items.page);
                        }}
                      >
                        <h2>{items.label}</h2>
                      </button>
                    ))}

                    <div className="avaliable">
                      {BEDS.map((items) => (
                        <div className="beds-available" key={items.type}>
                          {items.free}
                          <p>{items.type}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : page ==="Register patient" ?( <RegisterPatient  onCancel={()=>setPage("Dashboard")} /> ):
            (
              <div>
                <h2>{page}</h2>
                <p>this page is not built yet </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
