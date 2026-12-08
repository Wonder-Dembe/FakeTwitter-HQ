
import { useState } from "react";
import "./PostModal.css";

function PostModal({ onClose, onPublish, user }) {
  const [content, setContent] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!content.trim()) return;

    onPublish(content.trim());
    setContent("");
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="post-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <button type="button" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
          <strong>Create a post</strong>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-user">
            <div className="modal-avatar">{user.avatar}</div>
            <strong>{user.name}</strong>
          </div>

          <textarea
            autoFocus
            placeholder="What is happening?!"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            maxLength={280}
          />

          <div className="modal-footer">
            <span>{content.length}/280</span>
            <button type="submit" disabled={!content.trim()}>
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PostModal;
