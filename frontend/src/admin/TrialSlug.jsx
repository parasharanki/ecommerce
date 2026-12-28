import { useState } from "react";

const createSlug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");

export default function TrialSlug() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [isSlugEdited, setIsSlugEdited] = useState(false);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);

    // Only auto-update the slug if the user hasn't manually edited it
    if (!isSlugEdited) {
      setSlug(createSlug(newTitle));
    }
  };

  const handleSlugChange = (e) => {
    setIsSlugEdited(true);
    setSlug(createSlug(e.target.value));
  };

  const handleResetSlug = () => {
    setIsSlugEdited(false);
    setSlug(createSlug(title));
  };

  return (
    <form>
      <div>
        <label>Title</label>
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Enter post title"
        />
      </div>

      <div>
        <label>Slug</label>
        <input
          type="text"
          value={slug}
          onChange={handleSlugChange}
          placeholder="auto-generated-slug"
        />
        {isSlugEdited && (
          <button type="button" onClick={handleResetSlug}>
            Reset to Auto-Slug
          </button>
        )}
      </div>
    </form>
  );
}
