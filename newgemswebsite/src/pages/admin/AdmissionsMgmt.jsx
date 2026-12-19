import React, { useState } from 'react';
import {
  Inbox,
  Search,
  Filter,
  Eye,
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  Download,
  Calendar,
  Phone,
  Mail,
  MapPin,
  GraduationCap
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { Modal } from '../../components/common/Modal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export const AdmissionsMgmt = () => {
  const { data, updateAdmissionStatus, deleteAdmissionEnquiry, showToast } = useSchool();
  const enquiries = data.admissionEnquiries || [];

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  const statuses = ['All', 'New', 'Under Review', 'Confirmed', 'Cancelled'];

  const filtered = enquiries.filter((e) => {
    const matchStatus = filterStatus === 'All' || e.status === filterStatus;
    const matchSearch =
      e.studentName.toLowerCase().includes(search.toLowerCase()) ||
      e.parentName.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.includes(search) ||
      e.applyingClass.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleExportCSV = () => {
    if (enquiries.length === 0) {
      showToast('No enquiries to export.', 'error');
      return;
    }
    const headers = ['ID', 'Parent Name', 'Student Name', 'Class', 'DOB', 'Phone', 'Email', 'Address', 'Status', 'Date'];
    const rows = enquiries.map((e) => [
      e.id,
      `"${e.parentName}"`,
      `"${e.studentName}"`,
      e.applyingClass,
      e.dob || '',
      e.phone,
      e.email || '',
      `"${e.address || ''}"`,
      e.status,
      e.submissionDate,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `admission_enquiries_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Enquiries exported to CSV.');
  };

  const statusStyles = {
    New: 'bg-amber-100 text-amber-800 border-amber-300',
    'Under Review': 'bg-sky-100 text-sky-800 border-sky-300',
    Confirmed: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    Cancelled: 'bg-rose-100 text-rose-800 border-rose-300',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Admission Enquiries Management</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review incoming parent requests, update pipeline status, inspect details, and export application records.
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export to CSV</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by student, parent, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white"
          />
        </div>

        {/* Status Filter Buttons */}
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

      {/* Table Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400 space-y-2">
            <Inbox className="w-10 h-10 mx-auto opacity-50" />
            <p className="text-sm font-bold">No Admission Enquiries Found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Student Name</th>
                  <th className="py-3.5 px-4 font-bold">Class</th>
                  <th className="py-3.5 px-4 font-bold">Parent & Phone</th>
                  <th className="py-3.5 px-4 font-bold">Submission Date</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((enq) => (
                  <tr key={enq.id} className="hover:bg-sky-50/40 transition">
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {enq.studentName}
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-sky-700">
                      {enq.applyingClass}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      <div>{enq.parentName}</div>
                      <div className="text-[11px] text-slate-400">{enq.phone}</div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-500">
                      {enq.submissionDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={enq.status}
                        onChange={(e) => updateAdmissionStatus(enq.id, e.target.value)}
                        className={`text-xs font-bold py-1 px-2.5 rounded-lg border focus:outline-none ${
                          statusStyles[enq.status] || 'bg-slate-100 text-slate-800 border-slate-200'
                        }`}
                      >
                        <option value="New">New</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedEnquiry(enq)}
                          className="p-1.5 text-sky-600 hover:bg-sky-50 rounded-lg transition"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteId(enq.id);
                            setDeleteConfirmOpen(true);
                          }}
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                          title="Delete Enquiry"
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

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <Modal
          isOpen={!!selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
          title="Admission Enquiry Details"
          maxWidth="max-w-xl"
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Application ID</span>
                <p className="font-mono font-bold text-slate-800">{selectedEnquiry.id}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Date Received</span>
                <p className="font-semibold text-slate-800">{selectedEnquiry.submissionDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 font-bold block mb-0.5">Student Full Name</span>
                <span className="font-bold text-slate-900 text-sm">{selectedEnquiry.studentName}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 font-bold block mb-0.5">Applying For Class</span>
                <span className="font-bold text-sky-700 text-sm">{selectedEnquiry.applyingClass}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 font-bold block mb-0.5">Date of Birth</span>
                <span className="font-semibold text-slate-800">{selectedEnquiry.dob || 'Not provided'}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <span className="text-slate-500 font-bold block mb-0.5">Previous School</span>
                <span className="font-semibold text-slate-800">{selectedEnquiry.prevSchool || 'None / Fresher'}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 space-y-1.5">
              <span className="text-slate-500 font-bold block">Parent Contact Coordinates</span>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{selectedEnquiry.parentName}</span>
                <span className="text-slate-400">•</span>
                <a href={`tel:${selectedEnquiry.phone}`} className="text-sky-600 font-bold hover:underline">
                  {selectedEnquiry.phone}
                </a>
              </div>
              {selectedEnquiry.email && (
                <div className="text-slate-600">{selectedEnquiry.email}</div>
              )}
              {selectedEnquiry.address && (
                <div className="text-slate-500 pt-1 border-t border-slate-200/60">
                  Address: {selectedEnquiry.address}
                </div>
              )}
            </div>

            {selectedEnquiry.message && (
              <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-slate-800">
                <span className="font-bold block text-amber-900 mb-1">Parent Message / Note:</span>
                <p className="leading-relaxed">{selectedEnquiry.message}</p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-slate-500">Current Status:</span>
              <select
                value={selectedEnquiry.status}
                onChange={async (e) => {
                  const status = e.target.value;
                  if (await updateAdmissionStatus(selectedEnquiry.id, status)) {
                    setSelectedEnquiry((prev) => prev ? { ...prev, status } : prev);
                  }
                }}
                className="text-xs font-bold py-1 px-3 rounded-lg border border-slate-200"
              >
                <option value="New">New</option>
                <option value="Under Review">Under Review</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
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
          if (deleteId) deleteAdmissionEnquiry(deleteId);
        }}
        title="Delete Admission Enquiry?"
        message="Are you sure you want to permanently delete this application record?"
      />
    </div>
  );
};
