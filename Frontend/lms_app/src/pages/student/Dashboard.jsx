import { useEffect, useState } from "react";
import { getAssignedCourses } from "../../api/student.api";
import CourseView from "./CourseView";

const StudentDashboard = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    getAssignedCourses().then(setCourses).catch(console.error);
  }, []);

  if (selectedCourse) {
    return (
      <CourseView
        course={selectedCourse}
        onBack={() => setSelectedCourse(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="section-title mb-6">My Courses</h1>

        {courses.length === 0 && (
          <div className="card text-center text-muted">
            No courses assigned yet.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div key={course._id} className="card flex flex-col">
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900">
                  {course.title}
                </h2>

                <p className="text-gray-600 mt-2 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <button
                className="btn-primary mt-6"
                onClick={() => setSelectedCourse(course)}
              >
                Open Course →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
