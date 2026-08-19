function NotFound() {
  return (
    <main>
      <section className="not-found">
        <span className="section-tag">404 ERROR</span>

        <h1>Page Not Found</h1>

        <p>
          Sorry, the page you are looking for does not exist.
        </p>

        <a href="/" className="home-button">
          Back to Home
        </a>
      </section>
    </main>
  );
}

export default NotFound;