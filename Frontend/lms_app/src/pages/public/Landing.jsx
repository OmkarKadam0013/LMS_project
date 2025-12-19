import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-28 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Internship Learning <br />
          <span className="text-blue-600">Management System</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Learn step-by-step. Track progress. Get certified.
        </p>

        <div className="mt-12 flex justify-center gap-6 flex-wrap">
          <Link
            to="/login"
            className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium shadow-md
                       hover:bg-blue-700 hover:shadow-lg transition-all duration-200"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="px-6 py-3 rounded-xl border border-blue-600 text-blue-600 font-medium
                       hover:bg-blue-50 hover:shadow transition-all duration-200"
          >
            Register as Student
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto grid gap-8 px-6 md:grid-cols-3">
          <Feature title="Structured Learning">
            Chapters unlock sequentially for focused learning.
          </Feature>

          <Feature title="Mentor-Guided Courses">
            Learn from experienced mentors and track your progress.
          </Feature>

          <Feature title="Verified Certificate">
            Download certificates after 100% course completion.
          </Feature>
        </div>
      </section>
    </div>
  );
};

const Feature = ({ title, children }) => (
  <div
    className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm
               hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
  >
    <h3 className="text-xl font-semibold text-gray-900 mb-3">
      {title}
    </h3>
    <p className="text-gray-600 leading-relaxed">
      {children}
    </p>
  </div>
);

export default Landing;
