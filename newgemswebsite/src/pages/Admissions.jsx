import React, { useState } from 'react';
import {
  GraduationCap,
  CheckCircle2,
  FileText,
  Clock,
  HelpCircle,
  AlertCircle,
  Send,
  Calendar,
  Sparkles,
  ChevronDown,
  Phone,
  Mail
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const Admissions = () => {
  const { data, submitAdmissionEnquiry, showToast } = useSchool();
  const { admissions, settings } = data;

  const [form, setForm] = useState({
    parentName: '',
    studentName: '',
    dob: '',
    applyingClass: 'Nursery',
    phone: '',
    email: '',
    address: '',
    prevSchool: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.parentName || !form.studentName || !form.phone || !form.applyingClass) {
      showToast('Please fill all mandatory fields.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const success = await submitAdmissionEnquiry(form, honeypot);
      if (!success) return;
      setSubmitted(true);
      setHoneypot('');
      setForm({
        parentName: '',
        studentName: '',
        dob: '',
        applyingClass: 'Nursery',
        phone: '',
        email: '',
        address: '',
        prevSchool: '',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const classOptions = [
    'Playgroup',
    'Nursery',
    'LKG',
    'UKG',
    'Class 1',
    'Class 2',
    'Class 3',
    'Class 4',
    'Class 5',
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-sky-900 via-sky-800 to-indigo-950 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            Admissions Open 2026-2027
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Begin Your Child's Journey of Excellence
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            {admissions.announcement}
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Step-by-Step Procedure */}
        <section id="procedure" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
              Four Simple Steps
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Admission Procedure & Guidelines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {admissions.procedure?.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between relative group hover:border-sky-400 hover:shadow-lg transition"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-sky-600 text-white font-black text-sm flex items-center justify-center mb-4 shadow">
                    {step.step}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2-Column Split: Eligibility Criteria & Required Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Eligibility Criteria */}
          <div id="eligibility" className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Age & Eligibility Norms</h3>
                <p className="text-xs text-slate-500">Government recognized age standards</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Standard / Class</th>
                    <th className="py-3 px-3">Age Required</th>
                    <th className="py-3 px-3">Evaluation Criteria</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {admissions.eligibility?.map((item, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition">
                      <td className="py-3.5 px-3 font-bold text-slate-900">{item.class}</td>
                      <td className="py-3.5 px-3 font-semibold text-sky-700">{item.age}</td>
                      <td className="py-3.5 px-3 text-slate-600">{item.criteria}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 space-y-1">
              <p className="font-bold">Important Age Criterion Note:</p>
              <p>Birth dates must match the officially registered municipal birth certificates.</p>
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div id="documents" className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200 shadow-md space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-slate-900">Mandatory Documents</h3>
                <p className="text-xs text-slate-500">Please prepare at the time of submission</p>
              </div>
            </div>

            <div className="space-y-3.5">
              {admissions.documents?.map((doc, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">{doc}</span>
                </div>
              ))}
            </div>

            {/* School Timings & Fee Note */}
            <div className="pt-4 border-t border-slate-100 space-y-3">
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-sky-600 flex-shrink-0 mt-0.5" />
                <span><strong>Office Timings:</strong> {admissions.timings}</span>
              </div>
              <p className="text-xs text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                <strong>Fee Policy:</strong> {admissions.feeInfo}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Admission Enquiry Form */}
        <section id="form" className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Promotional Info */}
            <div className="lg:col-span-5 bg-gradient-to-br from-sky-800 to-indigo-900 text-white p-8 sm:p-12 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-white/10 px-3 py-1 rounded-full inline-block">
                  Express Interest
                </span>
                <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                  Submit Online Admission Enquiry
                </h3>
                <p className="text-sm text-sky-100 leading-relaxed">
                  Fill in your details to schedule a campus tour, diagnostic assessment, or personal meeting with our academic counselors.
                </p>

                <div className="space-y-3 pt-6 border-t border-white/10 text-xs text-sky-200">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-amber-300" />
                    <span>Admissions Helpdesk: {settings.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-amber-300" />
                    <span>{settings.admissionEmail || settings.email}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 p-8 sm:p-12">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Enquiry Received</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Thank you for your interest in Gowtham English Medium High School. Your enquiry has been received by the school. To confirm your application or schedule a campus visit, please contact our admissions office at{' '}
                    <strong>{settings.phone}</strong>
                    {settings.admissionEmail || settings.email ? (
                      <>
                        {' '}or <strong>{settings.admissionEmail || settings.email}</strong>
                      </>
                    ) : null}.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow transition"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                    <label htmlFor="enquiry-website">Leave this field empty</label>
                    <input id="enquiry-website" name="website" type="text" autoComplete="off" tabIndex={-1}
                      value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Parent / Guardian Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        maxLength={150}
                        required
                        value={form.parentName}
                        onChange={handleChange}
                        placeholder="e.g. Ramesh Babu"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Student Full Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="studentName"
                        maxLength={150}
                        required
                        value={form.studentName}
                        onChange={handleChange}
                        placeholder="e.g. Harsha Vardhan"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Student Date of Birth
                      </label>
                      <input
                        type="date"
                        name="dob"
                        value={form.dob}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Class Seeking Admission For <span className="text-rose-500">*</span>
                      </label>
                      <select
                        name="applyingClass"
                        value={form.applyingClass}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      >
                        {classOptions.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        maxLength={30}
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98480 12345"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        maxLength={254}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="parent@example.com"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Residential Address / Village
                      </label>
                      <input
                        type="text"
                        name="address"
                        maxLength={1000}
                        value={form.address}
                        onChange={handleChange}
                        placeholder="e.g. Mylavaram / G.Konduru"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Previous School Attended (If any)
                      </label>
                      <input
                        type="text"
                        name="prevSchool"
                        maxLength={250}
                        value={form.prevSchool}
                        onChange={handleChange}
                        placeholder="Previous School Name"
                        className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Additional Message / Transport Requirement
                    </label>
                    <textarea
                      name="message"
                      maxLength={4000}
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Specify bus route or questions..."
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <p className="text-xs text-slate-500">Only share information needed for your enquiry. The school office will use these details to respond.</p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 px-6 bg-sky-600 hover:bg-sky-700 text-white font-black text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2 transform active:scale-95"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Submitting…' : 'Submit Admission Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section id="faqs" className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-md">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2 tracking-tight">
              Frequently Asked Questions (FAQ)
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {admissions.faqs?.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-slate-50/70 hover:bg-slate-100/70 transition"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-800 pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${
                      activeFaq === idx ? 'rotate-180 text-sky-600' : ''
                    }`}
                  />
                </button>
                {activeFaq === idx && (
                  <div className="p-5 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
