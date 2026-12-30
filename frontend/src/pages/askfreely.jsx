
import { useState } from "react";

function AskFreely() {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      category: "Academics",
      title: "How should I prepare for semester examinations?",
      description:
        "Can seniors suggest some useful preparation strategies and resources?",
      author: "Anonymous Student",
      anonymous: true,
      votes: 8,
    },
    {
      id: 2,
      category: "Placements",
      title: "Which programming language should I focus on for placements?",
      description:
        "I am preparing for placements and would like some guidance from seniors.",
      author: "Rahul",
      anonymous: false,
      votes: 12,
    },
    {
      id: 3,
      category: "Campus Life",
      title: "How can I join student clubs?",
      description:
        "I want to participate in college activities. Where can I find information?",
      author: "Anonymous Student",
      anonymous: true,
      votes: 5,
    },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Academics");
  const [anonymous, setAnonymous] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in both the question and its description.");
      return;
    }

    const newQuestion = {
      id: Date.now(),
      category,
      title,
      description,
      author: anonymous ? "Anonymous Student" : "You",
      anonymous,
      votes: 0,
    };

    setQuestions([newQuestion, ...questions]);
    setTitle("");
    setDescription("");
    setCategory("Academics");
    setAnonymous(false);
  }

  function handleVote(id) {
    setQuestions(
      questions.map((question) =>
        question.id === id
          ? { ...question, votes: question.votes + 1 }
          : question
      )
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">YOUR VOICE MATTERS</p>
          <h1>Ask Freely</h1>
          <p>
            Have a doubt? Ask without hesitation. Your campus community is
            here to help.
          </p>
        </div>
      </div>

      <div className="ask-layout">
        <section className="ask-form-card">
          <h2>Ask a Question</h2>
          <p className="ask-subtitle">
            No question is too small. Feel free to ask.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="question-title">Your Question</label>
            <input
              id="question-title"
              type="text"
              placeholder="What would you like to ask?"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />

            <label htmlFor="question-category">Choose a Category</label>
            <select
              id="question-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>Academics</option>
              <option>Placements</option>
              <option>Campus Life</option>
              <option>Technology</option>
              <option>General</option>
            </select>

            <label htmlFor="question-description">Add More Details</label>
            <textarea
              id="question-description"
              rows="4"
              placeholder="Explain your question here..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />

            <label className="anonymous-option">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(event) => setAnonymous(event.target.checked)}
              />
              Post anonymously
            </label>

            <button type="submit" className="ask-submit-btn">
              Post Question →
            </button>
          </form>
        </section>

        <section className="questions-section">
          <div className="questions-heading">
            <div>
              <h2>Community Questions</h2>
              <p>Learn, share and help each other.</p>
            </div>
            <span>{questions.length} Questions</span>
          </div>

          <div className="community-question-list">
            {questions.map((question) => (
              <article className="community-question-card" key={question.id}>
                <div className="question-card-top">
                  <span className="question-category">
                    {question.category}
                  </span>
                  <span className="question-author">
                    {question.author}
                  </span>
                </div>

                <h3>{question.title}</h3>
                <p>{question.description}</p>

                <div className="question-card-footer">
                  <button
                    type="button"
                    onClick={() => handleVote(question.id)}
                  >
                    ↑ Helpful ({question.votes})
                  </button>
                  <span>Be kind. Be supportive.</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AskFreely;
