export default function Home() {
  const tips = [
    "Wake up early",
    "Plan your day",
    "Avoid distractions",
    "Exercise daily",
    "Read books",
    "Take breaks",
  ];

  return (
    <div className="container">
      <h2>Daily Productivity Tips</h2>

      <div className="grid">
        {tips.map((tip, index) => (
          <div key={index} className="card">
            <h3>Tip #{index + 1}</h3>
            <p>{tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}