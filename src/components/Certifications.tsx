import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Award, Eye, X, ExternalLink, Calendar, GraduationCap } from 'lucide-react';
import { certificationsList } from '../data';
import { CertificationItem } from '../types';

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-100px 0px' });

  return (
    <section id="certifications" className="relative py-24 bg-[#050505] overflow-hidden border-t border-white/5">
      {/* Background ambient details */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-1/3 left-10 w-72 h-72 rounded-full bg-indigo-500/5 blur-[100px]" />
        <div className="absolute bottom-1/3 right-10 w-72 h-72 rounded-full bg-cyan-600/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={containerRef}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-[0.3em] text-cyan-400"
            id="certs-subtitle"
          >
            Credentials
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-sans font-extrabold text-white tracking-tight"
            id="certs-title"
          >
            Verified NPTEL Certifications
          </motion.h3>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-[1px] w-20 bg-gradient-to-r from-cyan-500 to-indigo-500 mx-auto rounded-full origin-center shadow-[0_0_8px_#06b6d4]"
          />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" id="certs-cards-grid">
          {certificationsList.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onClick={() => setSelectedCert(cert)}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/40 group cursor-pointer transition-all duration-300 flex flex-col justify-between h-full hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/5"
              id={`cert-card-${cert.id}`}
            >
              {/* Cover Image/Pattern representing certification theme */}
              <div className="relative aspect-video overflow-hidden bg-black flex items-center justify-center">
                {cert.image ? (
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-indigo-500/5" />
                )}
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-[#050505]/40 group-hover:bg-[#050505]/20 transition-colors" />

                {/* View Overlay Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-[2px]">
                  <span className="flex items-center gap-2 px-4 py-2 bg-[#050505] border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                    <Eye className="w-3.5 h-3.5 text-cyan-400 shadow-[0_0_8px_#06b6d4]" />
                    Preview Certificate
                  </span>
                </div>
              </div>

              {/* Certification Summary info */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4 bg-white/[0.02]">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[9px] font-mono uppercase text-cyan-400 font-bold tracking-wider">
                    <Award className="w-3.5 h-3.5 shadow-[0_0_8px_#06b6d4]" />
                    {cert.issuer}
                  </div>
                  <h4 className="font-sans font-bold text-base text-white group-hover:text-cyan-400 transition-colors leading-snug">
                    {cert.title}
                  </h4>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-[11px] font-mono text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {cert.date}
                  </span>
                  {cert.grade && (
                    <span className="text-cyan-400 font-bold bg-cyan-500/10 px-2 py-0.5 rounded text-[10px]">
                      {cert.grade}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Popup Previews */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" id="cert-preview-modal-root">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="absolute inset-0 bg-[#050505]/90 backdrop-blur-md"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-[#050505] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
                id="cert-preview-modal-body"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition-all z-20"
                  aria-label="Close Preview"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Simulated Certificate Display */}
                <div className="relative aspect-[4/3] sm:aspect-[1.6] bg-black flex items-center justify-center p-6 sm:p-12 border-b border-white/10">
                  {/* Watermark grid */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]" />
                  
                  {/* Decorative Certificate Frame */}
                  <div className="relative w-full h-full border-4 border-double border-white/10 rounded-xl p-4 sm:p-8 flex flex-col justify-between items-center text-center bg-white/[0.02]">
                    <div className="absolute -top-3.5 bg-black px-3 py-1 border border-white/10 rounded-md">
                      <Award className="w-6 h-6 text-cyan-400 shadow-[0_0_8px_#06b6d4]" />
                    </div>

                    <div className="space-y-2 mt-4">
                      <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-gray-500 font-bold block">
                        CERTIFICATE OF COMPLETION
                      </span>
                      <p className="text-gray-400 text-xs font-sans">This is verified to confirm that</p>
                      <h5 className="font-sans font-black text-lg sm:text-2xl bg-gradient-to-r from-cyan-400 to-indigo-400 text-transparent bg-clip-text">
                        GOBINATH M
                      </h5>
                    </div>

                    <div className="space-y-1.5 max-w-md">
                      <p className="text-gray-400 text-xs font-sans leading-relaxed">has successfully completed the course in</p>
                      <h6 className="font-sans font-bold text-sm sm:text-base text-white leading-snug">
                        {selectedCert.title}
                      </h6>
                      <p className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider">{selectedCert.issuer}</p>
                    </div>

                    <div className="flex justify-between items-center w-full border-t border-white/10 pt-4 mt-2 text-[9px] sm:text-[10px] font-mono text-gray-500 uppercase">
                      <span className="flex flex-col items-start gap-0.5">
                        <span>Issued Date</span>
                        <span className="text-gray-300 font-semibold">{selectedCert.date}</span>
                      </span>
                      {selectedCert.grade && (
                        <span className="flex flex-col items-center gap-0.5">
                          <span>Performance Grade</span>
                          <span className="text-cyan-400 font-bold bg-cyan-500/10 px-1.5 py-0.5 rounded">{selectedCert.grade}</span>
                        </span>
                      )}
                      <span className="flex flex-col items-end gap-0.5">
                        <span>Verified by</span>
                        <span className="text-gray-300 font-semibold">NPTEL</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Modal Footer Info / Credential links */}
                <div className="p-6 bg-black/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-1">
                    <h5 className="font-sans font-bold text-sm text-white">{selectedCert.title}</h5>
                    <p className="font-sans text-xs text-gray-400">Issuer: {selectedCert.issuer} • Verified Credential</p>
                  </div>

                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider text-[11px] font-sans transition-all inline-flex items-center justify-center gap-1.5 self-start sm:self-center shadow-[0_0_8px_#06b6d4]"
                    >
                      <span>Verify Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
