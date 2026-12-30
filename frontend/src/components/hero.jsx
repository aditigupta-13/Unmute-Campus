
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="w-full bg-purple-50 px-6 py-20 md:py-28">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <span className="mb-5 rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold text-purple-700">
          YOUR CAMPUS. YOUR VOICE.
        </span>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-gray-900 md:text-6xl">
          Speak up. Stay informed.
          <span className="block text-purple-600">
            Be involved.
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-gray-600 md:text-lg">
          A space where every student can ask questions,
          discover opportunities and stay connected with
          their campus community.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            to="/ask-freely"
            className="rounded-xl bg-purple-600 px-7 py-3.5 font-semibold text-white no-underline transition hover:bg-purple-700"
          >
            Ask a Question →
          </Link>

          <Link
            to="/notices"
            className="rounded-xl border border-purple-200 bg-white px-7 py-3.5 font-semibold text-purple-700 no-underline transition hover:bg-purple-100"
          >
            Explore Notices
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
