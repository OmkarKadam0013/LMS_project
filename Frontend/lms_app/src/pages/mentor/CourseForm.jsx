import { useState } from "react";
import { createCourse } from "../../api/mentor.api";

const CourseForm = ({ onCreated }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await createCourse({ title, description });
    setTitle("");
    setDescription("");
    onCreated();
  };

  return (
    <form onSubmit={submit} className="card mb-6">
      <h3 className="text-xl font-semibold mb-4">
        Create New Course
      </h3>

      <input
        className="input mb-3"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="input mb-4"
        placeholder="Course Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button className="btn-medium cursor-pointer">
        Create Course
      </button>
    </form>
  );
};

export default CourseForm;
