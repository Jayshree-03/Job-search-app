document.getElementById("searchBtn").addEventListener("click", async () => {
  const jobType = document.getElementById("jobType").value.trim();
  const resultsDiv = document.getElementById("results");

  if (!jobType) {
    resultsDiv.innerHTML = `<p>Please enter a job type.</p>`;
    return;
  }

  try {
    const response = await fetch(`http://localhost:5000/jobs?type=${jobType}`);
    if (!response.ok) throw new Error("Failed to fetch jobs");

    const jobs = await response.json();
    if (jobs.length === 0) {
      resultsDiv.innerHTML = `<p>No jobs found for "${jobType}".</p>`;
      return;
    }

    resultsDiv.innerHTML = jobs
      .map(
        (job) =>
          `<div class="job">
            <h3>${job.title}</h3>
            <p>Type: ${job.type}</p>
            <p>Location: ${job.location}</p>
          </div>`
      )
      .join("");
  } catch (err) {
    resultsDiv.innerHTML = `<p>Error: ${err.message}</p>`;
  }
});
