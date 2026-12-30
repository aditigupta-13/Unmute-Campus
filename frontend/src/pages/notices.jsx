
import { useState } from "react";

function Notices() {
  const [notices, setNotices] = useState([
    {
      id: 1,
      category: "Academics",
      title: "Semester Examination Schedule Released",
      description:
        "The examination timetable for the upcoming semester examinations has been released. Students are advised to check the schedule.",
      date: "27 December 2026",
      tag: "Important",
    },
    {
      id: 2,
      category: "Campus",
      title: "Annual Cultural Fest Registrations Open",
      description:
        "Students can now register for the annual cultural fest and participate in music, dance and other activities.",
      date: "26 December 2026",
      tag: "New",
    },
    {
      id: 3,
      category: "Placements",
      title: "Internship Opportunities Available",
      description:
        "New internship opportunities are available for interested students. Check the eligibility criteria before applying.",
      date: "25 December 2026",
      tag: "Opportunity",
    },
  ]);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Academics");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const categories = [
    "All",
    "Academics",
    "Placements",
    "Campus",
    "Events",
    "General",
  ];

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || notice.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  function handleAddNotice(event) {
    event.preventDefault();

    const newNotice = {
      id: Date.now(),
      category,
      title,
      description,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      tag: "New",
      fileName: selectedFile?.name || "",
    };

    setNotices((previousNotices) => [newNotice, ...previousNotices]);

    setTitle("");
    setCategory("Academics");
    setDescription("");
    setSelectedFile(null);
    setShowForm(false);
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAMPUS INFORMATION</p>
          <h1>Campus Notices</h1>
          <p>
            Stay updated with announcements, important dates and opportunities.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(!showForm)}
        >
          + Upload Notice
        </button>
      </div>

      <div className="notice-summary">
        <div>
          <span>Total Notices</span>
          <h2>{notices.length}</h2>
        </div>
        <div>
          <span>Latest Updates</span>
          <h2>{Math.min(notices.length, 3).toString().padStart(2, "0")}</h2>
        </div>
      </div>

      {showForm && (
        <div className="notice-page-card notice-upload-form">
          <div className="notice-form-heading">
            <div>
              <p className="eyebrow">ADMIN PANEL</p>
              <h2>Upload a New Notice</h2>
              <p>Add notice details or select an original notice document.</p>
            </div>
            <button type="button" onClick={() => setShowForm(false)}>
              ✕
            </button>
          </div>

          <form onSubmit={handleAddNotice}>
            <label>Notice Title</label>
            <input
              type="text"
              placeholder="Enter notice title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
            />

            <label>Category</label>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.filter((item) => item !== "All").map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <label>Notice Description / Text</label>
            <textarea
              placeholder="Enter the notice details here..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows="5"
              required
            />

            <label>Upload Original Notice (Optional)</label>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={(event) =>
                setSelectedFile(event.target.files?.[0] || null)
              }
            />

            {selectedFile && (
              <p className="selected-file">
                Selected: {selectedFile.name}
              </p>
            )}

            <div className="ai-preview-note">
              <span>✦ AI Notice Intelligence</span>
              <p>
                Gemini will summarize the notice and extract important dates
                and eligibility details in a later integration step.
              </p>
            </div>

            <button type="submit" className="primary-button">
              Publish Notice
            </button>
          </form>
        </div>
      )}

      <div className="notice-toolbar">
        <input
          type="search"
          placeholder="Search campus notices..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="notice-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={activeCategory === item ? "active" : ""}
              onClick={() => setActiveCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="notice-page-list">
        {filteredNotices.length > 0 ? (
          filteredNotices.map((notice) => (
            <article className="notice-page-card" key={notice.id}>
              <div className="notice-page-top">
                <span className="notice-page-category">
                  {notice.category}
                </span>
                <span className="notice-page-tag">{notice.tag}</span>
              </div>

              <h3>{notice.title}</h3>
              <p>{notice.description}</p>

              {notice.fileName && (
                <p className="selected-file">
                  Original file: {notice.fileName}
                </p>
              )}

              <div className="notice-page-footer">
                <span>{notice.date}</span>
                <button
                  type="button"
                  onClick={() => alert(notice.description)}
                >
                  Read more →
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="notice-page-card">
            <h3>No notices found</h3>
            <p>Try another search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notices;
