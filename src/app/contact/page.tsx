export default function Contact() {
  return (
    <div className="container">
      <h2>Send Your Suggestions</h2>

      <form className="form">
        <input type="text" placeholder="Your Name" required />
        <textarea placeholder="Your Suggestion" required></textarea>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}