
import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import "./App.css";

import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Card from "./components/card";
import Footer from "./components/footer";

import Notices from "./pages/notices.jsx";
import AskFreely from "./pages/askfreely.jsx";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Hero />

      <section className="mx-auto w-full max-w-7xl px-6 py-14">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-purple-600">
            Explore Un-Mute Campus
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            Everything you need, in one place.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            Stay connected with your campus, share your thoughts
            and discover opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card
            title="Campus Notices"
            description="Find important college announcements, updates and academic information in one accessible place."
            action="Explore Notices"
            onAction={() => navigate("/notices")}
          />

          <Card
            title="Ask Freely"
            description="Have a doubt or something on your mind? Ask questions and express yourself without hesitation."
            action="Ask a Question"
            onAction={() => navigate("/ask-freely")}
          />

          <Card
            title="AI Campus Assistant"
            description="Get help understanding campus-related questions through an AI-powered assistant."
            action="Explore Assistant"
            onAction={() => navigate("/ai-assistant")}
          />
        </div>
      </section>

      <section className="bg-purple-50 px-6 py-14">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Your voice matters.
          </h2>

          <p className="mt-3 text-gray-600">
            Don't hesitate to participate. Your questions deserve
            to be heard.
          </p>

          <button
            onClick={() => navigate("/ask-freely")}
            className="mt-6 rounded-xl bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-700"
          >
            Start Speaking Up →
          </button>
        </div>
      </section>
    </>
  );
}

function PlaceholderPage({ title, description }) {
  return (
    <section className="mx-auto flex min-h-[55vh] max-w-5xl flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl text-purple-700">
        ✦
      </div>

      <h1 className="text-3xl font-bold text-gray-900">
        {title}
      </h1>

      <p className="mt-4 max-w-xl leading-7 text-gray-600">
        {description}
      </p>

      <p className="mt-5 text-sm font-medium text-purple-600">
        More features coming soon!
      </p>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <div className={`app ${theme} flex min-h-screen flex-col`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="w-full flex-1">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/notices" element={<Notices />} />

          <Route path="/ask-freely" element={<AskFreely />} />

          <Route
            path="/ai-assistant"
            element={
              <PlaceholderPage
                title="AI Campus Assistant"
                description="Get assistance with campus-related questions and find useful information through our AI-powered campus assistant."
              />
            }
          />

          <Route
            path="/opportunities"
            element={
              <PlaceholderPage
                title="Campus Opportunities"
                description="Discover internships, events, competitions and other opportunities available to students."
              />
            }
          />

          <Route
            path="*"
            element={
              <PlaceholderPage
                title="Page Not Found"
                description="The page you're looking for doesn't exist."
              />
            }
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
