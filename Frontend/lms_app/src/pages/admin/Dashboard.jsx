import CreateMentor from "./CreateMentor";
import MentorApproval from "./MentorApproval";
import UsersList from "./UsersList";
import Analytics from "./Analytics";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6 space-y-10">
        <h1 className="text-3xl font-bold">
          Admin Panel
        </h1>

        <Analytics />
        <CreateMentor />
        <MentorApproval />
        <UsersList />
      </div>
    </div>
  );
};

export default AdminDashboard;
