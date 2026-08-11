import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Download, Send, MapPin, Github, Phone } from 'lucide-react';
import { SectionHeading, SectionWrapper } from '@/components/ui/SectionHeading';
import { Suspense, lazy } from 'react';

const ContactScene = lazy(() => import('@/components/three/ContactScene'));

const contactItems = [
  {
    label: 'Phone',
    value: '+91 72003 21740',
    href: 'tel:+917200321740',
    icon: Phone,
  },
  {
    label: 'GitHub',
    value: 'github.com/HariHaran.P.K',
    href: 'https://github.com/Hariharan78-alt',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/HariHaran.P.K',
    href: 'https://www.linkedin.com/in/hari-haran-438132318',
    icon: () => (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setSending(true);

    try {
      const formData = new FormData(form);

      const response = await fetch(
        'https://formsubmit.co/ajax/vtu21375@veltech.edu.in',
        {
          method: 'POST',
          body: formData,
          headers: {
            Accept: 'application/json',
          },
        }
      );

      if (response.ok) {
        setSent(true);
        form.reset();

        setTimeout(() => {
          setSent(false);
        }, 4000);
      } else {
        alert('Unable to send the message. Please try again.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <SectionWrapper id="contact" className="relative">
      {/* Background 3D scene */}
      <div className="absolute inset-0 z-0 opacity-40">
        <Suspense fallback={null}>
          <ContactScene />
        </Suspense>
      </div>

      <div className="relative z-10">
        <SectionHeading
          code="06"
          title="READY FOR THE NEXT MISSION?"
          subtitle="LET'S BUILD SOMETHING EXTRAORDINARY."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-steel-300 text-sm leading-relaxed mb-6">
              I'm open to opportunities, collaborations, and conversations about
              building impactful software. Whether you have a project in mind
              or just want to connect, I'd love to hear from you.
            </p>

            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 hud-border glass-panel rounded-sm group hover:border-accent-red/30 transition-colors"
                  data-cursor-hover
                >
                  <div className="w-10 h-10 rounded-full border border-steel-300/20 bg-navy-700/50 flex items-center justify-center text-steel-200 group-hover:text-accent-red-bright group-hover:border-accent-red/40 transition-all">
                    <Icon />
                  </div>

                  <div>
                    <div className="font-mono text-[10px] text-steel-400 tracking-widest uppercase">
                      {item.label}
                    </div>

                    <div className="text-sm text-steel-100 font-medium">
                      {item.value}
                    </div>
                  </div>
                </a>
              );
            })}

            <div className="flex items-center gap-2 p-4 text-steel-400">
              <MapPin size={16} className="text-accent-red" />
              <span className="text-sm">
                India — Available Worldwide (Remote)
              </span>
            </div>

            <a
              href="/resume.pdf"
              download
              className="btn-ghost w-full px-6 py-3 rounded-sm text-sm inline-flex items-center justify-center gap-2"
              data-cursor-hover
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="hud-border glass-panel p-6 md:p-8 rounded-sm space-y-5"
          >
            <div className="font-mono text-xs text-accent-red tracking-widest mb-2">
              [ TRANSMISSION FORM ]
            </div>

            {/* Hidden FormSubmit configuration */}
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact — Hariharan"
            />

            <input
              type="hidden"
              name="_template"
              value="table"
            />

            <input
              type="hidden"
              name="_captcha"
              value="false"
            />

            {/* Name */}
            <div>
              <label className="font-mono text-[10px] text-steel-400 tracking-widest uppercase block mb-2">
                Name
              </label>

              <input
                type="text"
                name="name"
                required
                className="w-full bg-navy-800/50 border border-steel-300/15 px-4 py-3 rounded-sm text-sm text-steel-100 focus:border-accent-red/50 focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-mono text-[10px] text-steel-400 tracking-widest uppercase block mb-2">
                Email
              </label>

              <input
                type="email"
                name="email"
                required
                className="w-full bg-navy-800/50 border border-steel-300/15 px-4 py-3 rounded-sm text-sm text-steel-100 focus:border-accent-red/50 focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            {/* Message */}
            <div>
              <label className="font-mono text-[10px] text-steel-400 tracking-widest uppercase block mb-2">
                Message
              </label>

              <textarea
                name="message"
                required
                rows={4}
                className="w-full bg-navy-800/50 border border-steel-300/15 px-4 py-3 rounded-sm text-sm text-steel-100 focus:border-accent-red/50 focus:outline-none transition-colors resize-none"
                placeholder="Your message..."
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={sending || sent}
              className="btn-primary w-full px-6 py-3 rounded-sm text-sm inline-flex items-center justify-center gap-2 disabled:opacity-50"
              data-cursor-hover
            >
              {sent ? (
                'TRANSMISSION SENT'
              ) : sending ? (
                'TRANSMITTING...'
              ) : (
                <>
                  <Send size={16} />
                  SEND TRANSMISSION
                </>
              )}
            </button>
          </motion.form>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-steel-300/10 text-center">
          <p className="font-mono text-xs text-steel-400/60 tracking-wider">
            HARIHARAN P.K — PYTHON DEVELOPER
          </p>

          <p className="font-mono text-[10px] text-steel-400/40 mt-2">
            BUILT WITH REACT • THREE.JS • FRAMER MOTION
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}