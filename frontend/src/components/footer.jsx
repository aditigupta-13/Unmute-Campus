
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-gray-900 px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">
        <div>
          <h2 className="text-xl font-bold">
            Un-Mute Campus
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
            Your voice matters. Stay informed, ask freely
            and become part of your campus community.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Quick Links</h3>

          <div className="mt-3 flex flex-col gap-2 text-sm text-gray-400">
            <Link to="/" className="text-gray-400 no-underline hover:text-white">
              Home
            </Link>
            <Link to="/notices" className="text-gray-400 no-underline hover:text-white">
              Notices
            </Link>
            <Link to="/ask-freely" className="text-gray-400 no-underline hover:text-white">
              Ask Freely
            </Link>
            <Link to="/ai-assistant" className="text-gray-400 no-underline hover:text-white">
              AI Assistant
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Connect With Us</h3>
          <div className="mt-3 flex gap-4 text-sm text-gray-400">
            <span>Instagram</span>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-gray-700 pt-5 text-center text-sm text-gray-500">
        © 2026 Un-Mute Campus. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
