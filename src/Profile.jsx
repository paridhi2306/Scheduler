import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Sparkles, FileText, Pencil, Trash2 } from "lucide-react";
import EditNoteModal from "./components/EditNoteModal";
import Navbar from "./components/Navbar";
import NoteComposer from "./components/NoteComposer";

// Soft pastel rotation matching your Figma palette
const PASTEL_STYLES = [
  "bg-amber-50 border-amber-200/80",
  "bg-emerald-50 border-emerald-200/80",
  "bg-violet-50 border-violet-200/80",
  "bg-orange-50 border-orange-200/80",
  "bg-sky-50 border-sky-200/80",
  "bg-pink-50 border-pink-200/80",
];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");
  const navigate = useNavigate();
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

    const fetchInitialData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [meRes, notesRes] = await Promise.all([
          fetch("http://localhost:3000/api/auth/me", { headers }),
          fetch("http://localhost:3000/api/notes", { headers }),
        ]);

        const meData = await meRes.json();
        if (!meRes.ok) throw new Error(meData.message || "Session expired");
        setUser(meData.user);

        if (notesRes.ok) {
          const notesData = await notesRes.json();
          setNotes(notesData.notes || []);
        }
      } catch (err) {
        localStorage.removeItem("token");
        setError(err.message);
        navigate("/");
      }
    };

    fetchInitialData();
  }, [navigate]);

  const handleCreateNote = async ({ title, content }) => {
    const token = localStorage.getItem("token");
    const response = await fetch("http://localhost:3000/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to create note");
    }

    // Add the new note to the top of the list immediately
    setNotes((prev) => [data.note, ...prev]);
  };

  const handleUpdateNote = async (noteId, { title, content }) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:3000/api/notes/${noteId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title, content }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to update note");

    setNotes((prev) => prev.map((n) => (n.note_id === noteId ? data.note : n)));
  };

  const handleDeleteNote = async (noteId) => {
    const token = localStorage.getItem("token");
    const response = await fetch(`http://localhost:3000/api/notes/${noteId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Failed to delete note");

    setNotes((prev) => prev.filter((n) => n.note_id !== noteId));
  };

  const handleLogout = async () => {
    const token = (localS = torage.getItem("token"));
    try {
      await fetch("http://localhost:3000/api/auth/logout", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
    } finally {
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  const filteredNotes = notes.filter((note) => {
    const q = searchQuery.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      (note.content || "").toLowerCase().includes(q)
    );
  });

  if (error) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="w-full max-w-md p-4 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl text-center">
          {error}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-4 text-slate-600">
        <Loader2 className="w-8 h-8 animate-spin text-violet-500 mb-2" />
        <p className="text-sm font-medium">Loading your workspace...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      <Navbar
        user={user}
        onLogout={handleLogout}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Pastel Hero Banner */}
        <section className="rounded-3xl bg-linear-to-r from-violet-100 via-purple-50 to-violet-100 border border-violet-200/60 p-8 sm:p-10">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-violet-700 mb-2">
            <Sparkles size={14} />
            Your little corner
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your notes, <span className="text-violet-600">your space.</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            A softer place for your thoughts, lists, and little ideas.
          </p>
        </section>

        {/* Expandable New Note Composer */}
        <NoteComposer onCreateNote={handleCreateNote} />

        {/* Notes Section */}
        <section>
          <div className="flex items-center gap-2.5 mb-4">
            <h2 className="text-lg font-bold text-slate-800">All notes</h2>
            <span className="text-xs font-semibold text-slate-500 bg-slate-200/70 px-2.5 py-0.5 rounded-full">
              {filteredNotes.length}{" "}
              {filteredNotes.length === 1 ? "note" : "notes"}
            </span>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="text-center py-12 bg-white/60 border border-dashed border-slate-300 rounded-2xl">
              <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-sm text-slate-500">
                Your mind is clear. Create your first note above.
              </p>
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  : "flex flex-col gap-3"
              }
            >
              {filteredNotes.map((note, idx) => (
                <article
                  key={note.note_id}
                  onClick={() => setEditingNote(note)}
                  className={`group relative p-5 rounded-2xl border transition hover:shadow-md cursor-pointer ${
                    PASTEL_STYLES[idx % PASTEL_STYLES.length]
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-slate-800">
                      {note.title}
                    </h3>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingNote(note);
                        }}
                        className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-white/60 rounded-lg cursor-pointer"
                        title="Edit note"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNote(note.note_id);
                        }}
                        className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-white/60 rounded-lg cursor-pointer"
                        title="Delete note"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  {note.content && (
                    <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed mb-3">
                      {note.content}
                    </p>
                  )}
                  <p className="text-xs text-slate-400">
                    Updated {new Date(note.updated_at).toLocaleDateString()}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
      {editingNote && (
        <EditNoteModal
          note={editingNote}
          onClose={() => setEditingNote(null)}
          onSave={handleUpdateNote}
          onDelete={handleDeleteNote}
        />
      )}
    </div>
  );
}
