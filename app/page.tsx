export default function HomePage() {
  return (
    <main className="page">
      <section className="hero">
        <h1>Agentic Next.js Starter</h1>
        <p>
          This project is ready to deploy to Vercel. Update the content to match
          your product vision.
        </p>
      </section>
      <section className="features">
        <div className="feature-card">
          <h2>Next.js 14</h2>
          <p>Leverage the latest App Router patterns with streaming support.</p>
        </div>
        <div className="feature-card">
          <h2>TypeScript Ready</h2>
          <p>Strict typing improves confidence as your project grows.</p>
        </div>
        <div className="feature-card">
          <h2>Vercel Optimized</h2>
          <p>Deploy in seconds with the provided production-ready pipeline.</p>
        </div>
      </section>
    </main>
  );
}
