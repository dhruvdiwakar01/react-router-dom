import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center max-w-lg">

        <h1 className="text-8xl font-extrabold text-gray-700">404</h1>

        <h2 className="mt-4 text-3xl font-semibold">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-400">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 bg-white text-black rounded-lg hover:bg-gray-200 transition"
        >
          Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;
