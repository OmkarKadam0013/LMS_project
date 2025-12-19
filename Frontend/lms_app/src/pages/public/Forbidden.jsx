import { Link } from "react-router-dom";

const Forbidden = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="card max-w-md w-full text-center p-8">
        {/* Icon */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
          <span className="text-2xl">🚫</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-red-600">
          403 Forbidden
        </h1>

        {/* Message */}
        <p className="mt-3 text-gray-600 leading-relaxed">
          You don’t have permission to access this page.
          If you believe this is a mistake, please contact your administrator.
        </p>

        {/* Actions */}
        <div className="mt-6 flex justify-center gap-4">
          <Link to="/" className="btn-secondary">
            Go Home
          </Link>

          <Link to="/login" className="btn-primary">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Forbidden;
