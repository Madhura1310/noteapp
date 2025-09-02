// components/NotesList.js
import { useState } from "react";
import styles from "../styles/NotesList.module.css";

export default function NotesList({ notes, onDelete, onEdit }) {
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Function to format date in a readable format
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const handleEditClick = (note) => {
    setEditingNoteId(note.note_id || note._id);
    setEditTitle(note.note_title);
    setEditContent(note.note_content);
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim() || !editContent.trim()) return;
    
    onEdit(editingNoteId, {
      note_title: editTitle,
      note_content: editContent
    });
    
    setEditingNoteId(null);
    setEditTitle("");
    setEditContent("");
  };

  const handleCancelEdit = () => {
    setEditingNoteId(null);
    setEditTitle("");
    setEditContent("");
  };

  if (notes.length === 0) {
    return (
      <div className={styles.notesContainer}>
        <p className={styles.noNotes}>No notes yet. Create your first note!</p>
      </div>
    );
  }

  return (
    <div className={styles.notesContainer}>
      {notes.map((note) => (
        <div key={note.note_id || note._id} className={styles.noteCard}>
          {editingNoteId === (note.note_id || note._id) ? (
            <div className={styles.editMode}>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className={styles.editTitle}
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className={styles.editContent}
                rows={4}
              />
              <div className={styles.editActions}>
                <button onClick={handleSaveEdit} className={styles.saveEditBtn}>
                  Save
                </button>
                <button onClick={handleCancelEdit} className={styles.cancelEditBtn}>
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.noteHeader}>
                <h3 className={styles.noteTitle}>{note.note_title}</h3>
                <div className={styles.noteActions}>
                  <button 
                    onClick={() => handleEditClick(note)} 
                    className={styles.editBtn}
                    aria-label="Edit note"
                  >
                    ✏️
                  </button>
                  <button 
                    onClick={() => onDelete(note.note_id || note._id)} 
                    className={styles.deleteBtn}
                    aria-label="Delete note"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p className={styles.noteContent}>{note.note_content}</p>
              <div className={styles.noteMeta}>
                <span className={styles.noteDate}>
                  Created: {formatDate(note.created_on)}
                </span>
                {note.last_update && (
                  <span className={styles.noteDate}>
                    Updated: {formatDate(note.last_update)}
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}