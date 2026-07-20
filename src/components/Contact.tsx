import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, Github, Linkedin, Code2 } from 'lucide-react';
import { personalInfo } from '../data';

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  // Form states
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const recipientEmail = personalInfo.email;

  // Real-time basic validation helper
  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      tempErrors.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email address (e.g. name@domain.com).';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Please provide a subject line.';
    if (!formData.message.trim()) {
      tempErrors.message = 'Please write a brief message.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Please provide a longer message (minimum 10 characters).';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field if the user is typing
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const payload = new FormData();
      payload.append('name', formData.name);
      payload.append('email', formData.email);
      payload.append('subject', formData.subject);
      payload.append('message', formData.message);
      payload.append('_subject', `Portfolio message from ${formData.name}`);
      payload.append('_template', 'table');
      payload.append('_captcha', 'false');

      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: payload,
      });

      if (!response.ok) {
        throw new Error('Message could not be sent.');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-600/5 blur-[150px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="contact-subtitle"
          >
            Get In Touch
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="contact-title"
          >
            Let's Build Something Incredible
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Info Cards & Social Links */}
          <div className="lg:col-span-5 space-y-6" id="contact-info-container">
            <div className="space-y-4">
              <h4 className="font-sans font-bold text-lg text-white">Contact Information</h4>
              <p className="text-gray-400 text-sm font-sans leading-relaxed font-light">
                I am actively seeking software engineering roles, web developer assignments, and collaborative machine learning research. Feel free to connect!
              </p>
                <p className="text-xs text-gray-500 font-sans leading-relaxed">
                  Your form submission is sent directly to <span className="text-cyan-400">{recipientEmail}</span> so the admin receives your details by email.
                </p>
              <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl flex items-center justify-between group hover:border-cyan-500/20 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono uppercase text-gray-500 font-bold block tracking-wider">Email Me</span>
                    <a href={`mailto:${personalInfo.email}`} className="text-sm font-sans font-semibold text-gray-200 hover:text-cyan-400 transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                
                <button
                  onClick={copyEmailToClipboard}
                  className="p-2 text-gray-500 hover:text-white rounded-lg hover:bg-white/5 transition-colors relative"
                  title="Copy email address"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-400 animate-bounce" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl flex items-center gap-4 group hover:border-cyan-500/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-gray-500 font-bold block tracking-wider">Call Me</span>
                  <a href={`tel:${personalInfo.phone}`} className="text-sm font-sans font-semibold text-gray-200 hover:text-cyan-400 transition-colors">
                    +91 {personalInfo.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-white/5 border border-white/10 p-4.5 rounded-xl flex items-center gap-4 group hover:border-cyan-500/20 transition-all duration-300">
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-gray-500 font-bold block tracking-wider">Location</span>
                  <span className="text-sm font-sans font-semibold text-gray-200 block">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Channels Card */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl space-y-4">
              <span className="text-[9px] font-mono uppercase text-gray-500 font-bold block tracking-wider">Professional Networks</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#050505] border border-white/10 hover:border-cyan-500/30 text-gray-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-sans justify-center"
                >
                  <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                  LinkedIn
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#050505] border border-white/10 hover:border-cyan-500/30 text-gray-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-sans justify-center"
                >
                  <Github className="w-4 h-4 text-white" />
                  GitHub
                </a>
                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#050505] border border-white/10 hover:border-cyan-500/30 text-gray-300 hover:text-white transition-all flex items-center gap-2 text-xs font-bold uppercase tracking-wider font-sans justify-center"
                >
                  <Code2 className="w-4 h-4 text-[#F89F1B]" />
                  LeetCode
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7" id="contact-form-container">
            <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl backdrop-blur-md relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  /* Success Frame */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-5"
                    id="contact-success-view"
                  >
                    <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.2)] animate-pulse">
                      <CheckCircle2 className="w-12 h-12" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-sans font-extrabold text-xl text-white">Message Transmitted Successfully!</h4>
                      <p className="text-gray-400 font-sans text-sm max-w-sm mx-auto font-light">
                        Thank you for reaching out, Gobinath has received your signal and will respond shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitStatus('idle')}
                      className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 text-gray-200 text-xs font-bold uppercase tracking-wider font-sans transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  /* Form Frame */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                    noValidate
                    id="contact-form-el"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name Field */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-[9px] font-mono uppercase text-gray-400 font-bold block tracking-wider">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-[#050505] border ${
                            errors.name ? 'border-red-500/60 focus:ring-red-500' : 'border-white/10 focus:ring-cyan-500 focus:border-cyan-500'
                          } rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:border-transparent transition-all`}
                          placeholder="your name"
                          disabled={isSubmitting}
                        />
                        {errors.name && (
                          <span className="text-xs text-red-400 flex items-center gap-1 font-sans">
                            <AlertCircle className="w-3 h-3" />
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email Field */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-[9px] font-mono uppercase text-gray-400 font-bold block tracking-wider">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 bg-[#050505] border ${
                            errors.email ? 'border-red-500/60 focus:ring-red-500' : 'border-white/10 focus:ring-cyan-500 focus:border-cyan-500'
                          } rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:border-transparent transition-all`}
                          placeholder="email@example.com"
                          disabled={isSubmitting}
                        />
                        {errors.email && (
                          <span className="text-xs text-red-400 flex items-center gap-1 font-sans">
                            <AlertCircle className="w-3 h-3" />
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="subject" className="text-[9px] font-mono uppercase text-gray-400 font-bold block tracking-wider">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-[#050505] border ${
                          errors.subject ? 'border-red-500/60 focus:ring-red-500' : 'border-white/10 focus:ring-cyan-500 focus:border-cyan-500'
                        } rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:border-transparent transition-all`}
                        placeholder="collaboration request"
                        disabled={isSubmitting}
                      />
                      {errors.subject && (
                        <span className="text-xs text-red-400 flex items-center gap-1 font-sans">
                          <AlertCircle className="w-3 h-3" />
                          {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message Field */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-[9px] font-mono uppercase text-gray-400 font-bold block tracking-wider">
                        Message Content
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-[#050505] border ${
                          errors.message ? 'border-red-500/60 focus:ring-red-500' : 'border-white/10 focus:ring-cyan-500 focus:border-cyan-500'
                        } rounded-xl text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:border-transparent transition-all resize-none`}
                        placeholder="describe your project or inquiry..."
                        disabled={isSubmitting}
                      />
                      {errors.message && (
                        <span className="text-xs text-red-400 flex items-center gap-1 font-sans">
                          <AlertCircle className="w-3 h-3" />
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-12 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:bg-cyan-800 text-black font-bold uppercase tracking-widest text-[11px] transition-all duration-300 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 group cursor-pointer hover:-translate-y-0.5"
                      id="contact-form-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
                          <span>Establishing Secure Connection...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          <span>Transmit Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
