"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, CheckCircle, HelpCircle, FileText, Send } from "lucide-react";
import { useState } from "react";

export default function Admissions() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", grade: "", message: "" });
  const [status, setStatus] = useState(null);

  const steps = [
    { title: "Registration", description: "Visit the school or register online to begin the process." },
    { title: "Entrance Test", description: "Students undergo a baseline assessment in core subjects." },
    { title: "Interview", description: "A formal interaction with the student and parents." },
    { title: "Final Admission", description: "Completion of document verification and fee payment." },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("success"), 1500);
  };

  return (
    <div className="pt-0 pb-24">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/admissions.png" 
            alt="Admissions at IOE" 
            fill 
            className="object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-6xl font-black text-white mb-6 tracking-tighter"
          >
            Start Your Journey
          </motion.h1>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto font-medium">
            Admissions Now Open for the 2026-27 Academic Session.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {/* Process Steps */}
        <section>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider mb-4">
              <CheckCircle className="h-5 w-5" />
              Enrollment Process
            </div>
            <h2 className="text-4xl font-bold text-secondary">Simple 4-Step Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm text-center relative z-10"
              >
                <div className="w-16 h-16 mx-auto bg-blue-50 text-secondary text-3xl font-black rounded-full mb-6 flex items-center justify-center border-2 border-blue-100">
                  {index + 1}
                </div>
                <h4 className="text-xl font-bold text-secondary mb-4">{step.title}</h4>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
            {/* Connector Line (Desktop) */}
            <div className="hidden lg:block absolute top-10 left-10 right-10 h-1 bg-blue-50 -z-10" />
          </div>
        </section>

        {/* Fees & Inquiry Form */}
        <section className="flex flex-col lg:flex-row gap-16">
          {/* Fees Sidebar */}
          <div className="lg:w-1/3 space-y-8">
            <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
              <div className="flex items-center gap-3 text-secondary font-bold mb-6">
                <FileText className="h-6 w-6" />
                Fee Structure
              </div>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We believe in providing quality education at affordable rates. Download our latest fee structure for the year 2026-27.
              </p>
              <button 
                onClick={() => alert("PDF Download Starting...")}
                className="w-full flex items-center justify-center gap-2 py-4 bg-secondary text-white rounded-xl font-bold shadow-lg hover:bg-accent transition-all hover:scale-105 active:scale-95"
              >
                <Download size={20} />
                Download PDF
              </button>
            </div>

            <div className="p-8 bg-white border border-blue-100 rounded-3xl">
              <div className="flex items-center gap-3 text-secondary font-bold mb-6">
                <HelpCircle className="h-6 w-6" />
                Need Help?
              </div>
              <p className="text-slate-600 mb-6">Contact our admission office for guidance.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-700 font-bold">
                  <span>+92 5828 123456</span>
                </div>
                <div className="flex items-center gap-3 text-blue-700 font-bold">
                  <span>admissions@ioe.edu.pk</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3">
            <div className="bg-white p-12 rounded-[2rem] border border-blue-100 shadow-xl shadow-blue-900/5">
              <h3 className="text-3xl font-black text-secondary mb-8">Inquiry Form</h3>
              
              {status === "success" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 text-center"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={48} />
                  </div>
                  <h4 className="text-2xl font-bold text-secondary mb-2">Inquiry Sent!</h4>
                  <p className="text-slate-600">Our admission team will contact you within 24 hours.</p>
                  <button onClick={() => setStatus(null)} className="mt-8 text-blue-600 underline font-bold">Send another message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-1">
                    <label className="block text-secondary font-bold mb-2">Student Name</label>
                    <input 
                      type="text" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="Enter full name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-secondary font-bold mb-2">Parent Email</label>
                    <input 
                      type="email" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-secondary font-bold mb-2">Phone Number</label>
                    <input 
                      type="tel" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                      placeholder="+92 XXX XXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-1">
                    <label className="block text-secondary font-bold mb-2">Applying for Grade</label>
                    <select 
                      required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all"
                      value={formData.grade}
                      onChange={(e) => setFormData({...formData, grade: e.target.value})}
                    >
                      <option value="">Select Grade</option>
                      <option value="primary">Primary</option>
                      <option value="secondary">Secondary</option>
                      <option value="higher-secondary">Higher Secondary</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-secondary font-bold mb-2">Message</label>
                    <textarea 
                      rows="4" required 
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none"
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button 
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full py-5 bg-secondary text-white rounded-xl font-bold text-lg shadow-xl hover:bg-accent transition-all disabled:opacity-70 flex items-center justify-center gap-3"
                    >
                      {status === "sending" ? "Sending..." : "Submit Inquiry"}
                      <Send size={20} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
