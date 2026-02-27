import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNotices } from '../context/NoticeContext';

export default function NoticeBoard() {
  const { user } = useAuth();
  const { notices, addNotice, updateNotice, deleteNotice } = useNotices();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [newText, setNewText] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const isAdmin = user?.role === 'admin';

  const startEdit = (notice) => {
    setEditingId(notice.id);
    setEditText(notice.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const saveEdit = () => {
    if (editText.trim()) {
      updateNotice(editingId, editText);
      cancelEdit();
    }
  };

  const handleAdd = () => {
    if (newText.trim()) {
      addNotice(newText);
      setNewText('');
      setShowAddForm(false);
    }
  };

  if (notices.length === 0 && !isAdmin) return null;

  return (
    <div className="bg-slate-800 text-white border-b border-slate-700">
      <div className="px-4 py-2 flex items-center gap-4 min-h-[44px]">
        {/* Notice ticker with auto-scroll */}
        <div className="flex-1 overflow-hidden relative">
          <div
            className="flex items-center gap-6"
            style={{
              animation: notices.length > 0 ? 'scrollTicker 25s linear infinite' : 'none',
            }}
          >
            {notices.length > 0 ? (
              <>
                {notices.map((n) => (
                  <span key={n.id} className="whitespace-nowrap text-sm font-medium">
                    {n.text} <span className="text-amber-500/60 mx-2">•</span>
                  </span>
                ))}
                {/* Duplicate for seamless loop */}
                {notices.map((n) => (
                  <span key={`dup-${n.id}`} className="whitespace-nowrap text-sm font-medium">
                    {n.text} <span className="text-amber-500/60 mx-2">•</span>
                  </span>
                ))}
              </>
            ) : (
              <span className="text-slate-400 text-sm">No notices yet.</span>
            )}
          </div>
        </div>

        {/* Admin controls */}
        {isAdmin && (
          <div className="flex items-center gap-2 shrink-0">
            {showAddForm ? (
              <>
                <input
                  type="text"
                  value={newText}
                  onChange={(e) => setNewText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                  placeholder="New notice..."
                  className="px-3 py-1.5 rounded bg-slate-700 text-white text-sm w-48 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  autoFocus
                />
                <button
                  onClick={handleAdd}
                  className="px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-sm font-medium"
                >
                  Add
                </button>
                <button
                  onClick={() => { setShowAddForm(false); setNewText(''); }}
                  className="px-3 py-1.5 rounded bg-slate-600 hover:bg-slate-500 text-sm"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setShowAddForm(true)}
                className="px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-sm font-medium"
              >
                + Add Notice
              </button>
            )}
          </div>
        )}
      </div>

      {/* Admin: Edit/Delete modal or inline - use a simple dropdown/list */}
      {isAdmin && notices.length > 0 && (
        <div className="px-4 pb-2 border-t border-slate-700 pt-2">
          <div className="text-xs text-slate-400 mb-2">Manage notices:</div>
          <div className="flex flex-wrap gap-2">
            {notices.map((n) => (
              <div
                key={n.id}
                className="flex items-center gap-2 bg-slate-700/50 rounded px-2 py-1.5"
              >
                {editingId === n.id ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                      className="px-2 py-1 rounded bg-slate-600 text-white text-sm w-40 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      autoFocus
                    />
                    <button
                      onClick={saveEdit}
                      className="px-2 py-1 rounded bg-amber-600 hover:bg-amber-500 text-xs"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="px-2 py-1 rounded bg-slate-600 hover:bg-slate-500 text-xs"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-sm truncate max-w-[200px]">{n.text}</span>
                    <button
                      onClick={() => startEdit(n)}
                      className="text-amber-400 hover:text-amber-300 text-xs"
                      title="Edit"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteNotice(n.id)}
                      className="text-red-400 hover:text-red-300 text-xs"
                      title="Delete"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      <style>{`
        @keyframes scrollTicker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
