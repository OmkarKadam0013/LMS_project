import { useState } from "react";
import { addChapter } from "../../api/mentor.api";

const ChapterForm = ({ courseId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await addChapter(courseId, { title, description, videoUrl });
    setTitle("");
    setDescription("");
    setVideoUrl("");
    alert("Chapter added");
  };

  return (
    <form onSubmit={submit} className="card">
      <h3 className="text-xl font-semibold mb-4">
        Add Chapter
      </h3>

      <input
        className="input mb-3"
        placeholder="Chapter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        className="input mb-3"
        placeholder="Chapter Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <input
        className="input mb-4"
        placeholder="Video URL (optional)"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
      />

      <button className="btn-medium cursor-pointer">
        Add Chapter
      </button>
    </form>
  );
};

export default ChapterForm;
