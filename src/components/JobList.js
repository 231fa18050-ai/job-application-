import React from "react";

function JobList({ jobs, deleteJob }) {

  return (
    <div>

      {jobs.map((job) => (
        <div key={job.id} className="job-card">

          <h3>{job.company}</h3>
          <p>{job.role}</p>
          <p>Status: {job.status}</p>

          <button
            className="delete-btn"
            onClick={() => deleteJob(job.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default JobList;