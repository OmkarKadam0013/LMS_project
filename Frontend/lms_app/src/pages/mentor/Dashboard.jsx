import { useEffect, useState } from "react";
import { getMyCourses } from "../../api/mentor.api";
import CourseForm from "./CourseForm";
import CourseDetail from "./CourseDetail";

const MentorDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        const data = await getMyCourses();
        if (isMounted) setCourses(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchCourses();
    return () => (isMounted = false);
  }, []);

  if (selectedCourse) {
    return (
      <CourseDetail
        course={selectedCourse}
        onBack={() => setSelectedCourse(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">
            Mentor Dashboard
          </h1>

          <button
            className="btn-medium cursor-pointer"
            onClick={() => setShowForm(!showForm)}
          >
            + Create Course
          </button>
        </div>

        {showForm && (
          <CourseForm onCreated={() => setShowForm(false)} />
        )}

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="card hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">
                {course.title}
              </h2>
              <p className="text-gray-600 mt-2">
                {course.description}
              </p>

              <button
                className="btn-medium mt-4 cursor-pointer"
                onClick={() => setSelectedCourse(course)}
              >
                Manage Course →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
