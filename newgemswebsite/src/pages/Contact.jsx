import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  Navigation
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const Contact = () => {
  const { data, submitContactMessage, showToast } = useSchool();
  const { settings } = data;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.name || !form.email || !form.message) {
      showToast('Please fill in your name, email and message.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const success = await submitContactMessage(form, honeypot);
      if (!success) return;
      setSubmitted(true);
      setHoneypot('');
      setForm({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-sky-950 via-slate-900 to-sky-900 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="text-xs font-black uppercase tracking-widest text-amber-300 bg-white/10 px-4 py-1.5 rounded-full inline-block mb-4 border border-white/20">
            Reach Out To Us
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Contact & Campus Location
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto mt-4 font-normal">
            Have questions about admissions, school curriculum, or transportation? We are here to assist you.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {/* Address */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Campus Address</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{settings.address}</p>
          </div>

          {/* Phone */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Phone Enquiries</h4>
            <p className="text-xs text-slate-500">{settings.phone}</p>
            {settings.altPhone && (
              <p className="text-xs text-slate-400 mt-0.5">{settings.altPhone}</p>
            )}
          </div>

          {/* Email */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Email Desk</h4>
            <p className="text-xs text-slate-500">{settings.email}</p>
            <p className="text-xs text-slate-400 mt-0.5">{settings.admissionEmail}</p>
          </div>

          {/* Working Hours */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Office Hours</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{settings.workingHours}</p>
          </div>
        </div>

        {/* Form and Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-md">
            <h3 className="text-2xl font-black text-slate-900 mb-2">Send Us a Direct Message</h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              Please enter your details below. We will get back to your queries promptly.
            </p>

            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Message Received</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                  Your message has been received by the school. For direct assistance or urgent queries, please contact our school office at{' '}
                  <strong>{settings.phone}</strong>
                  {settings.email ? (
                    <>
                      {' '}or <strong>{settings.email}</strong>
                    </>
                  ) : null}.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold shadow hover:bg-sky-700 transition"
                >
                  Send Another Message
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
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      maxLength={150}
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. S. Anjaneyulu"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      maxLength={254}
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="e.g. anjaneyulu@gmail.com"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      maxLength={30}
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 99887 76655"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      maxLength={250}
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="e.g. Transport Query or Fee enquiry"
                      className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    maxLength={4000}
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your enquiry details here..."
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <p className="text-xs text-slate-500">Only share information needed for your enquiry. The school office will use these details to respond.</p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 bg-slate-900 hover:bg-sky-600 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting…' : 'Submit Message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Interactive Google Map Area */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md">
              <h4 className="font-bold text-slate-900 text-sm mb-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-sky-600" />
                <span>Locate Our Mylavaram Campus</span>
              </h4>

              {/* Responsive Google Maps Embed */}
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-inner">
                <iframe
                  title="Gowtham English Medium High School Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.2602579169525!2d80.63489037461393!3d16.76372242047294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35dcc8d89d9dd7%3A0x233d801cbc1e193e!2sGowtham%20High%20School!5e0!3m2!1sen!2sin!4v1797922686145!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              <div className="mt-4 p-3 bg-sky-50/70 rounded-xl border border-sky-100 text-xs text-sky-900">
                <strong>Directions:</strong> Located on the Main Road in close proximity to the Mylavaram RTC Bus Complex. Easy auto and bus connectivity from Vijayawada and Ibrahimpatnam.
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Gowtham%20High%20School%2C%20Mylavaram%2C%20Andhra%20Pradesh%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to Gowtham English Medium High School in Google Maps"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
