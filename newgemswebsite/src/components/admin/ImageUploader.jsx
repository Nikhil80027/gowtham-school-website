import React, { useState } from 'react';
import { UploadCloud, Image as ImageIcon, Link as LinkIcon, X, Check } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';

export const ImageUploader = ({
  value,
  onChange,
  label = 'Select Image',
  tag = 'upload',
  aspectRatio = 'aspect-video',
  recommended = 'JPG, PNG or WebP (up to 10 MB)',
}) => {
  const { uploadImageFile, showToast } = useSchool();
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlValue, setUrlValue] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file.', 'error');
      return;
    }

    try {
      setIsUploading(true);
      const dataUrl = await uploadImageFile(file, tag);
      onChange(dataUrl);
      showToast('Image uploaded successfully.', 'success');
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Error processing file upload.', 'error');
    } finally {
      setIsUploading(false);
    }
  };

  const handleApplyUrl = () => {
    if (!urlValue.trim()) return;
    onChange(urlValue.trim());
    setUrlValue('');
    setShowUrlInput(false);
    showToast('Image URL applied.');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-slate-700">{label}</label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[11px] font-semibold text-sky-600 hover:text-sky-700 inline-flex items-center gap-1"
        >
          <LinkIcon className="w-3 h-3" />
          <span>{showUrlInput ? 'Upload File' : 'Paste Image URL'}</span>
        </button>
      </div>

      {showUrlInput ? (
        <div className="flex gap-2">
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={urlValue}
            onChange={(e) => setUrlValue(e.target.value)}
            className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="button"
            onClick={handleApplyUrl}
            className="px-3 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold hover:bg-sky-700 transition"
          >
            Apply
          </button>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Preview Box */}
          <div
            className={`relative ${aspectRatio} w-full sm:w-36 rounded-2xl overflow-hidden bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center flex-shrink-0 group`}
          >
            {value ? (
              <>
                <img src={value} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => onChange('')}
                  className="absolute top-1.5 right-1.5 p-1 rounded-full bg-slate-900/80 text-white hover:bg-rose-600 transition"
                  title="Remove Image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </>
            ) : (
              <div className="text-center p-3 text-slate-400">
                <ImageIcon className="w-6 h-6 mx-auto mb-1 opacity-60" />
                <span className="text-[10px] block font-medium">No Image</span>
              </div>
            )}
          </div>

          {/* Upload Drop Trigger */}
          <label className="flex-1 w-full border-2 border-dashed border-slate-200 hover:border-sky-400 rounded-2xl p-4 cursor-pointer text-center bg-slate-50 hover:bg-sky-50/50 transition flex flex-col items-center justify-center">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileChange}
              disabled={isUploading}
              className="hidden"
            />
            <UploadCloud className="w-6 h-6 text-sky-600 mb-1" />
            <span className="text-xs font-bold text-slate-700">
              {isUploading ? 'Uploading image...' : 'Click to Upload / Replace Image'}
            </span>
            <span className="text-[11px] text-slate-400 mt-0.5">{recommended}</span>
          </label>
        </div>
      )}
    </div>
  );
};
