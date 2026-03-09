import React, { useState } from "react";
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import "./App.css";

function App() {

  const [jobs, setJobs] = useState([]);

  const addJob = (job) => {
    setJobs([...jobs, job]);
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  return (
    <div className="container">

      <h1>Job Application Tracker</h1>

      <JobForm addJob={addJob} />

      <JobList jobs={jobs} deleteJob={deleteJob} />

    </div>
  );
}

export default App;