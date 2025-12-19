import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-6">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-600 space-y-1">
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
        <p>
          Contact:
          <span className="ml-1 font-medium text-gray-700">
            omkarkadam0141@gmail.com
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
