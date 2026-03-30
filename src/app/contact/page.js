"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("success");
  };

  const contactInfo = [
    { icon: MapPin, title: "Our Location", detail: "Mirpur Chowk, Bhimber, Azad Jammu & Kashmir (AJK)", color: "text-blue-600 bg-blue-50" },
    { icon: Phone, title: "Phone Number", detail: "+92 5828 123456", color: "text-green-600 bg-green-50" },
    { icon: Mail, title: "Official Email", detail: "info@ioe.edu.pk", color: "text-purple-600 bg-purple-50" },
    { icon: Clock, title: "Working Hours", detail: "Mon - Sat: 8:00 AM - 2:00 PM", color: "text-amber-600 bg-amber-50" },
  ];

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <section className="bg-primary py-24 mb-20 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-5xl font-black text-secondary mb-6"
          >
            Get in Touch
          </motion.h1>
          <p className="text-xl text-blue-600 max-w-2xl mx-auto font-medium">
            Have questions? We're here to help. Reach out to us via any channel below.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-blue-50 shadow-sm flex items-center gap-6 hover:shadow-md transition-shadow"
              >
                <div className={`h-14 w-14 rounded-xl flex items-center justify-center shrink-0 ${info.color}`}>
                  <info.icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{info.title}</h4>
                  <p className="text-secondary font-bold leading-relaxed">{info.detail}</p>
                </div>
              </motion.div>
            ))}
            
            {/* Map Placeholder */}
            <div className="relative h-72 rounded-3xl overflow-hidden shadow-lg border-4 border-white">
               <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13264.444733446462!2d74.06145398285514!3d32.97746738127357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391fbb1f2b694b9b%3A0x6bba8d88e6e58983!2sBhimber!5e0!3m2!1sen!2spk!4v1711800000000!5m2!1sen!2spk"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter grayscale contrast-125"
               ></iframe>
               <div className="absolute inset-0 bg-blue-600/10 pointer-events-none" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-12 rounded-[2.5rem] border border-blue-100 shadow-xl shadow-blue-900/5">
              <h3 className="text-3xl font-black text-secondary mb-8">Send us a Message</h3>
              
              {status === "success" ? (
                 <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={48} />
                  </div>
                  <h4 className="text-2xl font-bold text-secondary mb-2">Message Received!</h4>
                  <p className="text-slate-600">We will get back to you as soon as possible.</p>
                  <button onClick={() => setStatus(null)} className="mt-8 text-blue-600 underline font-bold">New Message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-secondary font-bold mb-2">Full Name</label>
                      <input 
                        type="text" required 
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all placeholder:text-slate-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-secondary font-bold mb-2">Email Address</label>
                      <input 
                        type="email" required 
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all placeholder:text-slate-300"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-secondary font-bold mb-2">Subject</label>
                    <input 
                      type="text" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all placeholder:text-slate-300"
                      placeholder="How can we help?"
                    />
                  </div>
                  <div>
                    <label className="block text-secondary font-bold mb-2">Your Message</label>
                    <textarea 
                      rows="5" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none placeholder:text-slate-300"
                      placeholder="Type your message here..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-5 bg-secondary text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-900/10 hover:bg-accent transition-all flex items-center justify-center gap-3 active:scale-95"
                  >
                    Send Message
                    <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
