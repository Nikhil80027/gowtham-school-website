import React, { useState } from 'react';
import {
  Mail,
  Search,
  Eye,
  Trash2,
  Calendar,
  Phone,
  CheckCircle,
  Inbox
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export const ContactsMgmt = () => {
  const { data, updateContactStatus, deleteContactMessage } = useSchool();
  const messages = data.contactMessages || [];

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const statuses = ['All', 'New', 'Reviewed', 'Resolved'];

  const filtered = messages.filter((m) => {
    const matchStatus = filterStatus === 'All' || m.status === filterStatus;
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const statusStyles = {
    New: 'bg-amber-100 text-amber-800 border-amber-300',
    Reviewed: 'bg-sky-100 text-sky-800 border-sky-300',
    Resolved: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Contact Messages Inbox</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            General queries, transport requests, and communications submitted by visitors and alumni.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by sender, subject, or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                filterStatus === s
                  ? 'bg-sky-600 text-white shadow'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400 space-y-2">
            <Mail className="w-10 h-10 mx-auto opacity-50" />
            <p className="text-sm font-bold">No Contact Messages Found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Sender</th>
                  <th className="py-3.5 px-4 font-bold">Subject</th>
                  <th className="py-3.5 px-4 font-bold">Date</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((msg) => (
                  <tr key={msg.id} className="hover:bg-sky-50/40 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{msg.name}</div>
                      <div className="text-[11px] text-slate-400">{msg.email}</div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800 max-w-xs truncate">
                      {msg.subject || 'General Enquiry'}
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {msg.submissionDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={msg.status}
                        onChange={(e) => updateContactStatus(msg.id, e.target.value)}
                        className={`text-xs font-bold py-1 px-2.5 rounded-lg border focus:outline-none ${
                          statusStyles[msg.status] || 'bg-slate-100 text-slate-800'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Reviewed">Reviewed</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedMessage(msg)}
                          className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
                          title="Read Message"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteId(msg.id);
                            setDeleteConfirmOpen(true);
                          }}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="Delete Message"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Message Modal */}
      {selectedMessage && (
        <Modal
          isOpen={!!selectedMessage}
          onClose={() => setSelectedMessage(null)}
          title="Contact Message Details"
          maxWidth="max-w-lg"
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">{selectedMessage.name}</span>
                <span className="text-[11px] text-slate-400">{selectedMessage.submissionDate}</span>
              </div>
              <div className="text-slate-600 flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-sky-600" /> {selectedMessage.email}
                </span>
                {selectedMessage.phone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-sky-600" /> {selectedMessage.phone}
                  </span>
                )}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Subject</span>
              <h4 className="font-bold text-slate-900 text-sm">{selectedMessage.subject || 'No Subject'}</h4>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Message Body</span>
              <p className="text-slate-700 leading-relaxed whitespace-pre-line text-xs sm:text-sm">
                {selectedMessage.message}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-slate-500">Status:</span>
              <select
                value={selectedMessage.status}
                onChange={async (e) => {
                  const status = e.target.value;
                  if (await updateContactStatus(selectedMessage.id, status)) {
                    setSelectedMessage((prev) => prev ? { ...prev, status } : prev);
                  }
                }}
                className="text-xs font-bold py-1 px-3 rounded-lg border border-slate-200"
              >
                <option value="New">New</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={() => {
          if (deleteId) deleteContactMessage(deleteId);
        }}
        title="Delete Contact Message?"
        message="Are you sure you want to permanently delete this message record?"
      />
    </div>
  );
};
