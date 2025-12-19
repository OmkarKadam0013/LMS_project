import { useState } from "react";
import { assignStudents } from "../../api/mentor.api";

const StudentAssignment = ({ courseId }) => {
  const [studentIds, setStudentIds] = useState("");

  const submit = async () => {
    const ids = studentIds.split(",").map((id) => id.trim());
    await assignStudents(courseId, ids);
    setStudentIds("");
    alert("Students assigned");
  };

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-1">
        Assign Students
      </h3>
      <p className="text-sm text-gray-500 mb-4">
        Enter student IDs separated by commas
      </p>

      <input
        className="input mb-4"
        placeholder="e.g. 101, 102, 103"
        value={studentIds}
        onChange={(e) => setStudentIds(e.target.value)}
      />

      <button
        onClick={submit}
        className="btn-medium cursor-pointer"
      >
        Assign Students
      </button>
    </div>
  );
};

export default StudentAssignment;
