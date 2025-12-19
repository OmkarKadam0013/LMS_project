import { useEffect, useState } from "react";
import { getAllUsers, approveMentor } from "../../api/admin.api";

const MentorApproval = () => {
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    let mounted = true;

    const loadMentors = async () => {
      const users = await getAllUsers();
      const pending = users.filter(
        (u) => u.role === "mentor" && !u.isApproved
      );
      if (mounted) setMentors(pending);
    };

    loadMentors();
    return () => (mounted = false);
  }, []);

  const approve = async (id) => {
    await approveMentor(id);
    const users = await getAllUsers();
    setMentors(
      users.filter((u) => u.role === "mentor" && !u.isApproved)
    );
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">
        Pending Mentor Approvals
      </h2>

      {mentors.length === 0 && (
        <p className="text-gray-500">No pending requests</p>
      )}

      <ul className="space-y-3">
        {mentors.map((m) => (
          <li
            key={m._id}
            className="flex justify-between items-center
                       rounded-lg border p-4"
          >
            <div>
              <p className="font-medium">{m.fullName}</p>
              <p className="text-sm text-gray-500">
                {m.email}
              </p>
            </div>

            <button
              onClick={() => approve(m._id)}
              className="btn-small"
            >
              Approve
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MentorApproval;
