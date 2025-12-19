import { useState } from "react";
import { createMentor } from "../../api/admin.api";

const CreateMentor = ({ onCreated }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await createMentor({ fullName, email, password });
      setFullName("");
      setEmail("");
      setPassword("");
      onCreated?.();
      alert("Mentor created successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create mentor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="card max-w-xl">
      <h2 className="text-xl font-semibold mb-4">
        Create Mentor
      </h2>

      <div className="space-y-3">
        <input
          className="input"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="input"
          type="password"
          placeholder="Temporary Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="mt-4">
        <button
          type="submit"
          className="btn-medium"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Mentor"}
        </button>
      </div>
    </form>
  );
};

export default CreateMentor;
