// pages/notes.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import NotesList from "../components/NotesList";
import AddNoteModal from "../components/AddNoteModal";
import styles from "../styles/notes.module.css";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  // Check if user is authenticated
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    }
  }, [router]);

  // Fetch notes from backend (Flask API)
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      
      if (!token) {
        setError("No authentication token found. Please login again.");
        setLoading(false);
        router.push("/login");
        return;
      }
      
      const res = await fetch("http://127.0.0.1:5000/notes", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      
      if (res.ok) {
        const data = await res.json();
        setNotes(data || []);
        setError("");
      } else {
        if (res.status === 401) {
          setError("Authentication failed. Please login again.");
          localStorage.removeItem("token");
          router.push("/login");
        } else {
          setError("Failed to fetch notes");
        }
        console.error("Failed to fetch notes");
      }
    } catch (err) {
      console.error("Error fetching notes:", err);
      setError("An error occurred while fetching notes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (newNote) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/notes", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(newNote),
      });

      if (res.ok) {
        fetchNotes();
        setShowModal(false);
      } else {
        const errorData = await res.json();
        console.error("Failed to add note:", errorData.message);
        alert(`Error: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error:", err);
      alert("An error occurred while adding the note");
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      const token = localStorage.getItem("token");
      const confirmed = confirm("Are you sure you want to delete this note?");
      
      if (!confirmed) return;

      const res = await fetch(`http://127.0.0.1:5000/notes/${noteId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (res.ok) {
        fetchNotes();
        alert("Note deleted successfully");
      } else {
        const errorData = await res.json();
        console.error("Failed to delete note:", errorData.message);
        alert(`Error: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error:", err);
      alert("An error occurred while deleting the note");
    }
  };

  const handleEditNote = async (noteId, updatedNote) => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`http://127.0.0.1:5000/notes/${noteId}`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(updatedNote),
      });

      if (res.ok) {
        fetchNotes();
        alert("Note updated successfully");
      } else {
        const errorData = await res.json();
        console.error("Failed to update note:", errorData.message);
        alert(`Error: ${errorData.message}`);
      }
    } catch (err) {
      console.error("Error:", err);
      alert("An error occurred while updating the note");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <div className={styles.notesPage}>
        <h1>My Notes</h1>
        <p>Loading your notes...</p>
      </div>
    );
  }

  return (
    <div className={styles.notesPage}>
      <div className={styles.header}>
        <h1>My Notes</h1>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          Logout
        </button>
      </div>
      
      {error && (
        <div className={styles.error}>
          {error}
          <button onClick={fetchNotes} className={styles.retryButton}>
            Try Again
          </button>
        </div>
      )}
      
      <button className={styles.addBtn} onClick={() => setShowModal(true)}>
        + Add Note
      </button>

      <NotesList 
        notes={notes} 
        onDelete={handleDeleteNote}
        onEdit={handleEditNote}
      />

      {showModal && (
        <AddNoteModal
          onClose={() => setShowModal(false)}
          onSave={handleAddNote}
        />
      )}
    </div>
  );
}