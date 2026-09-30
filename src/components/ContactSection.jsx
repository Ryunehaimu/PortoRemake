import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { fetchFeedbacks, insertFeedback, insertContactMessage } from '../utils/dataService';
import { Mail, Send, MessageCircle, CheckCircle, Sparkles, User } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export default function ContactSection({ onPodSpeak }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  const defaultFeedbacks = [
    {
      id: 1,
      name: "Andi Pratama",
      role: "Engineering Lead",
      message: "Impressive QA automation methodologies and clean front-end execution on the BRI portal.",
      date: "Recent Transmission"
    },
    {
      id: 2,
      name: "Siti Rahma",
      role: "Product Manager",
      message: "The BRISPOT & Angkasa Pura UI designs are exceptionally intuitive and well structured.",
      date: "Recent Transmission"
    }
  ];

  const [feedbacks, setFeedbacks] = useState(defaultFeedbacks);

  const [feedbackInput, setFeedbackInput] = useState({
    name: '',
    feedback: ''
  });

  const [submittedFeedback, setSubmittedFeedback] = useState(false);
  const [feedbackError, setFeedbackError] = useState('');

  useEffect(() => {
    loadFeedbackData();
  }, []);

  const loadFeedbackData = async () => {
    try {
      const data = await fetchFeedbacks();
      if (data && data.length > 0) {
        setFeedbacks(data.map((d) => ({
          id: d.id,
          name: d.name,
          role: d.role || 'Guest Visitor',
          message: d.message,
          date: d.created_at ? new Date(d.created_at).toLocaleDateString() : 'Recent Transmission'
        })));
      }
    } catch {
      // use fallback
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSendWhatsApp = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    sounds.playLaser();

    insertContactMessage(formData).catch((err) => {
      console.warn('Contact message not saved to database:', err);
    });

    const text = `Halo Dede Rahmat, saya ${formData.name}${formData.phone ? ` (${formData.phone})` : ''}.\n\nPesan:\n${formData.message}`;
    const url = `https://wa.me/6289518368265?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');

    if (onPodSpeak) {
      onPodSpeak("Transmission dispatched via WhatsApp protocol and archived to database telemetry.");
    }
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    sounds.playLaser();

    insertContactMessage(formData).catch((err) => {
      console.warn('Contact message not saved to database:', err);
    });

    const subject = `Portfolio Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`;
    const mailto = `mailto:dederahmat927@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    if (onPodSpeak) {
      onPodSpeak("Email transmission client initialized with pre-filled message parameters.");
    }
  };

  const handleAddFeedback = async (e) => {
    e.preventDefault();
    if (!feedbackInput.name.trim() || !feedbackInput.feedback.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: feedbackInput.name,
      role: "Guest Visitor",
      message: feedbackInput.feedback,
      date: "Just Now"
    };

    try {
      await insertFeedback({
        name: newEntry.name,
        role: newEntry.role,
        message: newEntry.message
      });
    } catch (err) {
      console.warn('Feedback not saved to database:', err);
      setFeedbackError('Feedback could not be saved to the database. Please try again later.');
      setTimeout(() => setFeedbackError(''), 5000);
      return;
    }

    sounds.playPodChirp();

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.8 },
      colors: ['#00f0ff', '#c5a059', '#00ffc2']
    });

    setFeedbacks([newEntry, ...feedbacks]);
    setFeedbackInput({ name: '', feedback: '' });
    setFeedbackError('');
    setSubmittedFeedback(true);

    if (onPodSpeak) {
      onPodSpeak(`Feedback transmission from [${newEntry.name}] received and archived to MySQL database.`);
    }

    setTimeout(() => setSubmittedFeedback(false), 4000);
  };

  return (
    <section id="contact" className="py-24 bg-yorha-bg relative border-t border-yorha-border/60">
      {/* Glow backgrounds */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-yorha-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-card border border-yorha-border text-xs font-mono text-yorha-accent uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            Communication Protocol
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Get in Touch & Collaborate
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            Have a project, engineering role, or collaboration in mind? Direct transmissions are monitored and responded to promptly.
          </p>
        </div>

        {/* Balanced 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Contact Channels & Direct Form */}
          <div className="lg:col-span-7 space-y-6">
            {/* Quick Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={personalInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="p-5 rounded-2xl bg-yorha-card border border-yorha-border hover:border-emerald-400/80 transition-all flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-xs text-gray-400">WhatsApp Instant</p>
                  <p className="font-tech text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {personalInfo.socials.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${personalInfo.socials.email}`}
                onMouseEnter={() => sounds.playHover()}
                onClick={() => sounds.playClick()}
                className="p-5 rounded-2xl bg-yorha-card border border-yorha-border hover:border-yorha-accent/80 transition-all flex items-center gap-4 group"
              >
                <div className="p-3 rounded-xl bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-mono text-xs text-gray-400">Email Direct</p>
                  <p className="font-tech text-base font-bold text-white group-hover:text-yorha-accent transition-colors truncate max-w-[180px]">
                    {personalInfo.socials.email}
                  </p>
                </div>
              </a>
            </div>

            {/* Direct Message Form */}
            <div className="p-6 sm:p-8 rounded-3xl bg-yorha-card border border-yorha-border/80 shadow-2xl space-y-5 yorha-corner">
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Send className="w-5 h-5 text-yorha-accent" />
                Transmit Direct Message
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">
                    Your Name / Organization
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe / Tech Corp"
                    className="w-full px-4 py-3 rounded-xl bg-yorha-surface border border-yorha-border text-white text-sm focus:outline-none focus:border-yorha-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">
                    Contact Phone / WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 08123456789"
                    className="w-full px-4 py-3 rounded-xl bg-yorha-surface border border-yorha-border text-white text-sm focus:outline-none focus:border-yorha-accent transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-1.5 uppercase">
                    Message / Project Inquiry
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your requirements, timeline, or inquiries..."
                    className="w-full px-4 py-3 rounded-xl bg-yorha-surface border border-yorha-border text-white text-sm focus:outline-none focus:border-yorha-accent transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={handleSendWhatsApp}
                    onMouseEnter={() => sounds.playHover()}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono text-xs font-bold transition-all shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    onClick={handleSendEmail}
                    onMouseEnter={() => sounds.playHover()}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-yorha-accent hover:brightness-110 text-black font-mono text-xs font-bold transition-all shadow-cyan-glow"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Visitor Guestbook */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-yorha-card border border-yorha-border/80 shadow-2xl space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-yorha-surface text-[11px] font-mono text-yorha-gold border border-yorha-border mb-2">
                  <Sparkles className="w-3 h-3" /> Live Guestbook Feed
                </div>
                <h3 className="font-display text-xl font-bold text-white">
                  Visitor Guestbook
                </h3>
                <p className="text-gray-400 text-xs font-sans mt-1">
                  Leave a quick review or thought about Dede's work and this portfolio remake!
                </p>
              </div>

              {/* Feedback Form */}
              <form onSubmit={handleAddFeedback} className="space-y-3">
                <input
                  type="text"
                  value={feedbackInput.name}
                  onChange={(e) => setFeedbackInput({ ...feedbackInput, name: e.target.value })}
                  placeholder="Your Name / Title"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs focus:outline-none focus:border-yorha-accent transition-colors"
                />
                <textarea
                  rows={2}
                  value={feedbackInput.feedback}
                  onChange={(e) => setFeedbackInput({ ...feedbackInput, feedback: e.target.value })}
                  placeholder="Share your feedback or impression..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs focus:outline-none focus:border-yorha-accent transition-colors resize-none"
                />
                <button
                  type="submit"
                  onMouseEnter={() => sounds.playHover()}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-yorha-gold to-yorha-goldLight text-black font-mono text-xs font-bold hover:brightness-110 transition-all shadow-yorha"
                >
                  Submit Feedback Entry
                </button>
              </form>

              {/* Success notification */}
              {submittedFeedback && (
                <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center gap-2 animate-fadeIn">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  <span>Feedback recorded into active terminal memory & database!</span>
                </div>
              )}

              {/* Error notification */}
              {feedbackError && (
                <div className="p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 font-mono text-xs animate-fadeIn">
                  {feedbackError}
                </div>
              )}

              {/* Feedback Feed */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {feedbacks.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-yorha-surface/70 border border-yorha-border/60 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-yorha-accent" />
                        <span className="font-bold text-white">{item.name}</span>
                        <span className="text-gray-400 text-[10px]">({item.role})</span>
                      </div>
                      <span className="font-mono text-[10px] text-gray-500">{item.date}</span>
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed font-sans">
                      "{item.message}"
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
