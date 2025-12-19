import { useEffect, useState } from "react";
import {
  getCourseChapters,
  getMyProgress,
  completeChapter,
  getCertificate
} from "../../api/student.api";

const CourseView = ({ course, onBack }) => {
  const [chapters, setChapters] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    async function loadData() {
      const ch = await getCourseChapters(course._id);
      const progress = await getMyProgress();

      const completed = progress
        .filter((p) => p.course._id === course._id)
        .map((p) => p.chapter.order);

      setChapters(ch);
      setCompletedOrders(completed);

      setPercentage(
        ch.length === 0
          ? 0
          : Math.round((completed.length / ch.length) * 100)
      );
    }

    loadData();
  }, [course._id]);

  const nextOrder = completedOrders.length + 1;

  const handleComplete = async (chapterId) => {
    await completeChapter(chapterId);
    window.location.reload();
  };

  const handleCertificate = async () => {
    const cert = await getCertificate(course._id);
    window.open(cert.certificateUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto p-6">
        {/* Back */}
        <button
          onClick={onBack}
          className="mb-6 text-blue-600 font-medium hover:underline"
        >
          ← Back to Courses
        </button>

        {/* Header */}
        <div className="card mb-6">
          <h1 className="text-3xl font-bold mb-2">
            {course.title}
          </h1>
          <p className="text-gray-600 mb-4">
            {course.description}
          </p>

          {/* Progress */}
          <div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full `${bg-gradient-to-r}` from-green-400 to-green-600 transition-all"
                style={{ width: `${percentage}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-gray-600">
              Progress: <span className="font-semibold">{percentage}%</span>
            </p>
          </div>
        </div>

        {/* Chapters */}
        <div className="space-y-4">
          {chapters.map((chapter) => {
            const isCompleted = completedOrders.includes(chapter.order);
            const isUnlocked = chapter.order === nextOrder || isCompleted;

            return (
              <div key={chapter._id} className="card">
                <h3 className="font-semibold text-lg">
                  Chapter {chapter.order}: {chapter.title}
                </h3>

                {!isUnlocked && (
                  <p className="text-red-500 mt-2 font-medium">
                    🔒 Locked
                  </p>
                )}

                {isUnlocked && (
                  <>
                    <p className="mt-2 text-gray-600">
                      {chapter.description}
                    </p>

                    {chapter.videoUrl && (
                      <a
                        href={chapter.videoUrl}
                        target="_blank"
                        className="inline-block mt-3 text-blue-600 font-medium hover:underline"
                      >
                        ▶ Watch Video
                      </a>
                    )}

                    {!isCompleted && (
                      <button
                        className="btn-primary mt-4"
                        onClick={() => handleComplete(chapter._id)}
                      >
                        Mark as Completed
                      </button>
                    )}

                    {isCompleted && (
                      <p className="text-green-600 mt-3 font-semibold">
                        ✔ Completed
                      </p>
                    )}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Certificate */}
        {percentage === 100 && (
          <div className="mt-8 text-center">
            <button
              className="btn-primary px-10"
              onClick={handleCertificate}
            >
              🎓 Download Certificate
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseView;
