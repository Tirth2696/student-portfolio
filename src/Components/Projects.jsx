import { useEffect, useState } from "react";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";

function Projects() {
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.github.com/users/Tirth2696/repos")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch repositories");
        }
        return response.json();
      })
      .then((data) => {
        setRepositories(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <main>
      <section id="projects">
        <span className="section-tag">MY WORK</span>

        <h2>GitHub Projects</h2>

        <p>
          Here are my projects fetched dynamically from GitHub.
        </p>

        {loading && <LoadingSpinner />}

        {error && <ErrorMessage message={error} />}

        {!loading && !error && (
          <div className="project-grid">
            {repositories.map((repo) => (
              <div className="project-card" key={repo.id}>
                <div className="project-top">
                  <span>GITHUB</span>
                  <span>{repo.language || "CODE"}</span>
                </div>

                <h3>{repo.name}</h3>

                <p>
                  {repo.description || "No description available."}
                </p>

                <div className="project-tech">
                  ⭐ {repo.stargazers_count} Stars
                </div>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Repository →
                </a>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Projects;