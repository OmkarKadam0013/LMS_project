import { useEffect, useState } from "react";
import { getCourseProgress } from "../../api/mentor.api";

const CourseProgress = ({ courseId }) => {
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchProgress = async () => {
      try {
        const data = await getCourseProgress(courseId);
        if (mounted) setProgress(data);
      } catch (err) {
        console.error(err);
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchProgress();
    return () => (mounted = false);
  }, [courseId]);

  if (loading)
    return <p className="text-gray-500">Loading progress...</p>;

  if (progress.length === 0)
    return <p className="text-gray-500">No students assigned yet.</p>;

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">
        Student Progress
      </h3>

      <div className="space-y-4">
        {progress.map((item) => (
          <div
            key={item.student._id}
            className="border rounded-xl p-4"
          >
            <div className="flex justify-between mb-2">
              <div>
                <p className="font-medium">
                  {item.student.fullName}
                </p>
                <p className="text-sm text-gray-500">
                  {item.student.email}
                </p>
              </div>

              <p className="font-semibold">
                {item.completionPercentage}%
              </p>
            </div>

            <div className="h-2 bg-gray-200 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
                style={{
                  width: `${item.completionPercentage}%`
                }}
              />
            </div>

            <p className="text-sm text-gray-600 mt-2">
              {item.completedChapters} / {item.totalChapters} chapters completed
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseProgress;
