import React, { useState } from 'react';
import {
  Database,
  Download,
  Upload,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  FileCheck,
  HardDrive
} from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';

export const BackupRestore = () => {
  const { handleExportBackup, handleImportBackup, handleResetData, showToast } = useSchool();
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [importing, setImporting] = useState(false);

  const handleFileImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!window.confirm('Restore website content and images from this backup? Current published content will be replaced. Live inboxes will be preserved.')) { e.target.value = ''; return; }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        setImporting(true);
        const jsonContent = event.target.result;
        await handleImportBackup(jsonContent);
      } catch (err) {
        showToast('Invalid backup file format.', 'error');
      } finally {
        setImporting(false);
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Data Backup & Restore Center</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Export your complete website configuration and uploaded images to a portable JSON backup file, restore website content, or reset the public website to defaults. Live inboxes and admin accounts are not overwritten.
        </p>
      </div>

      {/* Info Callout */}
      <div className="p-4 sm:p-5 rounded-3xl bg-sky-50 border border-sky-100 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-sky-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs text-sky-900 leading-relaxed space-y-1">
          <p className="font-bold">Backup Recommendation:</p>
          <p>
            Export a backup regularly to keep a safe copy of your website content and uploaded media. Backups also contain private inbox records for reference; keep them confidential.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Export Backup */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Download Full Backup</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Generates a single self-contained <code className="text-emerald-700 bg-emerald-50 px-1 py-0.5 rounded">.json</code> file containing all settings, achievers, posters, gallery albums, news articles, and uploaded images.
            </p>
          </div>

          <button
            onClick={handleExportBackup}
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Backup File (.JSON)</span>
          </button>
        </div>

        {/* 2. Import / Restore */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. Restore from File</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Select an exported backup file from your computer to restore website text, posters, news and referenced images. Live enquiries and admin accounts are preserved.
            </p>
          </div>

          <label className="w-full py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-black text-xs rounded-xl shadow transition flex items-center justify-center gap-2 cursor-pointer text-center">
            <input
              type="file"
              accept=".json,application/json"
              onChange={handleFileImport}
              disabled={importing}
              className="hidden"
            />
            <Upload className="w-4 h-4" />
            <span>{importing ? 'Restoring Data...' : 'Choose JSON Backup File'}</span>
          </label>
        </div>

        {/* 3. Factory Reset */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-rose-100 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <RotateCcw className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Reset to Defaults</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Clears custom edits and restores the default website configuration for Gowtham English Medium High School.
            </p>
          </div>

          <button
            onClick={() => setResetConfirmOpen(true)}
            className="w-full py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl shadow transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Defaults</span>
          </button>
        </div>
      </div>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={resetConfirmOpen}
        onClose={() => setResetConfirmOpen(false)}
        onConfirm={handleResetData}
        title="Reset All Data to Default?"
        message="This will replace public website content with the original defaults and clear uploaded poster references. Live enquiries and admin accounts will be preserved. Download a backup first."
        confirmText="Confirm Reset"
        isDestructive={true}
      />
    </div>
  );
};
