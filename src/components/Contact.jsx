import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: null, message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const { error } = await supabase
        .from('zyron tech')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message
          }
        ]);

      if (error) throw error;

      setStatus({ type: 'success', message: 'Message sent successfully! We will get back to you soon.' });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({ type: 'error', message: 'Failed to send message. Please try again or email us directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };
  return (
    <section id="contact" className="py-32 bg-black text-white px-6 relative overflow-hidden">

      {/* Abstract background shapes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-center">

        {/* Left Info */}
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">Get in Contact</h2>
          <p className="text-gray-400 mb-10 max-w-md text-lg">
            Whether you need a cutting-edge web application or a rock-solid database architecture, we have the expertise to make it happen.
          </p>

          <div className="space-y-6">
            <div>
              <h4 className="text-gold text-sm font-bold uppercase tracking-widest mb-2">Email</h4>
              <p className="text-xl">zyrontech27@gmail.com</p>
            </div>
            <div>
              <h4 className="text-gold text-sm font-bold uppercase tracking-widest mb-2">Location</h4>
              <p className="text-xl">Nagpur</p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 bg-surface p-8 md:p-10 border border-border relative group">
          <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-black border border-border p-4 text-white focus:outline-none focus:border-gold transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-black border border-border p-4 text-white focus:outline-none focus:border-gold transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea
                id="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-black border border-border p-4 text-white focus:outline-none focus:border-gold transition-colors resize-none"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>

            {status.type === 'success' && (
              <div className="flex items-center gap-2 text-green-500 bg-green-500/10 p-4 border border-green-500/20">
                <CheckCircle size={18} />
                <p className="text-sm font-medium">{status.message}</p>
              </div>
            )}

            {status.type === 'error' && (
              <div className="flex items-center gap-2 text-red-500 bg-red-500/10 p-4 border border-red-500/20">
                <AlertCircle size={18} />
                <p className="text-sm font-medium">{status.message}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full font-bold tracking-widest py-4 mt-2 flex items-center justify-center gap-2 transition-colors duration-300 ${isSubmitting ? 'bg-gold/50 text-black/50 cursor-not-allowed' : 'bg-gold text-black hover:bg-white'
                }`}
            >
              {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'} {!isSubmitting && <Send size={18} />}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
