import React, { useState } from "react";
import { Pencil, Plus } from "lucide-react";

export default function NoteComposer({ onCreateNote }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleReset = () => {
    setTitle("");
    setContent("");
    setError("");
    setIsExpanded(false);
  };

  // Auto-grow the textarea as the user presses Enter or types more lines
  const handleContentChange = (e) => {
    setContent(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onCreateNote({ title: title.trim(), content });
      handleReset();
    } catch (err) {
      setError(err.message || "Failed to save note");
    } finally {
      setSaving(false);
    }
  };

  // Collapsed State ("Take a note..." bar)
  if (!isExpanded) {
    return (
      <div
        onClick={() => setIsExpanded(true)}
        className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center justify-between gap-3 shadow-sm cursor-text hover:border-violet-300 transition"
      >
        <div className="flex items-center gap-3 flex-1">
          <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
            <Pencil size={16} />
          </div>
          <span className="text-sm text-slate-400">Take a note...</span>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(true);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-violet-900 bg-violet-200 hover:bg-violet-300 rounded-xl transition cursor-pointer shrink-0"
        >
          <Plus size={16} />
          New note
        </button>
      </div>
    );
  }

  // Expanded State (Matches your screenshot)
  return (
    <form
      onSubmit={handleSave}
      className="bg-white border border-violet-200 rounded-2xl p-5 shadow-md space-y-4"
    >
      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
          placeholder="Give it a title"
          autoFocus
          className="w-full px-4 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition placeholder:text-slate-400"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-800 mb-1.5">
          Content
        </label>
        <textarea
          rows={3}
          value={content}
          onChange={handleContentChange}
          placeholder="Let your thoughts land here..."
          className="w-full px-4 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400 transition placeholder:text-slate-400 resize-none overflow-hidden"
        />
      </div>

      {error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}

      <div className="flex items-center justify-end gap-3 pt-1">
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 text-sm font-semibold text-violet-950 bg-violet-200 hover:bg-violet-300 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl shadow-sm transition cursor-pointer"
        >
          {saving ? "Saving..." : "Save Note"}
        </button>
      </div>
    </form>
  );
}