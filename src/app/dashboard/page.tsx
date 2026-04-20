"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

type Note = {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
};

export default function Dashboard() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const isAuthenticated = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated === false) router.push("/login");
  }, [isAuthenticated]);

  const fetchNotes = async () => {
    setLoading(true);
    const res = await apiFetch(`/api/notes?search=${search}`);
    setNotes(res.notes || []);
    setLoading(false);
  };

  useEffect(() => {
    if (isAuthenticated) fetchNotes();
  }, [search, isAuthenticated]);

  const createNote = async () => {
    if (!title.trim()) return;
    setCreating(true);
    await apiFetch("/api/notes", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    });
    setTitle("");
    setDescription("");
    setCreating(false);
    fetchNotes();
  };

  const deleteNote = async (id: string) => {
    setDeletingId(id);
    await apiFetch(`/api/notes/${id}`, { method: "DELETE" });
    setDeletingId(null);
    fetchNotes();
  };

  const startEditing = (note: Note) => {
    setEditingNote(note);
    setEditTitle(note.title);
    setEditDescription(note.description);
  };

  const cancelEditing = () => {
    setEditingNote(null);
    setEditTitle("");
    setEditDescription("");
  };

  const saveNote = async (id: string) => {
    if (!editTitle.trim()) return;
    setSavingId(id);
    await apiFetch(`/api/notes/${id}`, {
      method: "PUT",
      body: JSON.stringify({ title: editTitle, description: editDescription }),
    });
    setSavingId(null);
    setEditingNote(null);
    fetchNotes();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
          <p className="text-sm text-gray-500">Checking auth...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h1 className="text-base font-semibold text-gray-900 tracking-tight">MyNotes</h1>
        <button
          onClick={handleLogout}
          className="text-sm text-white hover:text-gray-900 transition cursor-pointer bg-red-500 px-4 py-2 rounded"
        >
          Sign out
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-6">

        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-3">
          <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">New note</p>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
          />
          <textarea
            placeholder="Write something..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none transition"
          />
          <button
            onClick={createNote}
            disabled={creating || !title.trim()}
            className="bg-black text-white text-sm font-medium rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
          >
            {creating ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Adding...
              </>
            ) : (
              "Add note"
            )}
          </button>
        </div>

        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            width="15" height="15" viewBox="0 0 15 15" fill="none"
          >
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.2" />
            <path d="M10.5 10.5L13.5 13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <input
            placeholder="Search notes..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg pl-9 pr-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin" />
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">
              {search ? "No notes match your search." : "No notes yet. Create your first one above."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notes.map((note) =>
              editingNote?._id === note._id ? (
                <div
                  key={note._id}
                  className="bg-white border-2 border-black rounded-2xl p-4 shadow-sm space-y-3"
                >
                  <p className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                    Editing note
                  </p>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition"
                  />
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={3}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-none transition"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => saveNote(note._id)}
                      disabled={savingId === note._id || !editTitle.trim()}
                      className="bg-black text-white text-sm font-medium rounded-lg px-4 py-2 flex items-center gap-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      {savingId === note._id ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          Saving...
                        </>
                      ) : (
                        "Save"
                      )}
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="text-sm text-gray-500 hover:text-gray-900 px-4 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  key={note._id}
                  className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm group"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{note.title}</h3>
                      {note.description && (
                        <p className="mt-1 text-sm text-gray-500 line-clamp-2">{note.description}</p>
                      )}
                      <p className="mt-2 text-xs text-gray-400">
                        {new Date(note.createdAt).toLocaleDateString("en-US", {
                          month: "short", day: "numeric", year: "numeric",
                        })}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      <button
                        onClick={() => startEditing(note)}
                        className="p-1.5 text-gray-300 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition cursor-pointer"
                        aria-label="Edit note"
                      >
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                          <path
                            d="M11.5 1.5L13.5 3.5L5 12H3V10L11.5 1.5Z"
                            stroke="currentColor" strokeWidth="1.2"
                            strokeLinecap="round" strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      <button
                        onClick={() => deleteNote(note._id)}
                        disabled={deletingId === note._id}
                        className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition disabled:opacity-40 cursor-pointer"
                        aria-label="Delete note"
                      >
                        {deletingId === note._id ? (
                          <div className="w-3.5 h-3.5 border-2 border-gray-300 border-t-red-400 rounded-full animate-spin" />
                        ) : (
                          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path
                              d="M5 5.5V11M7.5 5.5V11M10 5.5V11M2 3.5H13M6 3.5V2.5C6 2.22 6.22 2 6.5 2H8.5C8.78 2 9 2.22 9 2.5V3.5"
                              stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </main>
    </div>
  );
}