import { useState } from "react";
import styles from "../styles/AddNoteModal.module.css";

export default function AddNoteModal({ onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    
    // Send data with the exact field names the backend expects
    onSave({
      note_title: title,
      note_content: content
    });
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>Add New Note</h2>
        
        <div className={styles.inputGroup}>
          <label htmlFor="note-title">Note Title</label>
          <input
            id="note-title"
            type="text"
            placeholder="Enter note title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={styles.titleInput}
          />
        </div>
        
        <div className={styles.inputGroup}>
          <label htmlFor="note-content">Note Content</label>
          <textarea
            id="note-content"
            placeholder="Enter your note content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className={styles.contentTextarea}
            rows={6}
          />
        </div>
        
        <div className={styles.modalActions}>
          <button 
            onClick={handleSubmit} 
            className={styles.saveButton}
            disabled={!title.trim() || !content.trim()}
          >
            Save Note
          </button>
          <button onClick={onClose} className={styles.cancelButton}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}