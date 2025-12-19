import ChapterForm from "./ChapterForm";
import StudentAssignment from "./StudentAssignment";
import CourseProgress from "./CourseProgress";

const CourseDetail = ({ course, onBack }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto p-6">
        <button
          onClick={onBack}
          className="text-blue-600 font-medium mb-4 cursor-pointer hover:underline"
        >
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold">
          {course.title}
        </h1>
        <p className="text-gray-600 mt-2 mb-6">
          {course.description}
        </p>

        <div className="space-y-8">
          <ChapterForm courseId={course._id} />
          <StudentAssignment courseId={course._id} />
          <CourseProgress courseId={course._id} />
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
