"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { History, Eye, Target, Users } from "lucide-react";

export default function About() {
  const faculty = [
    { name: "Prof. Muhammad Salim", role: "Principal", subject: "Mathematics" },
    { name: "Dr. Ayesha Khan", role: "Vice Principal", subject: "English Literature" },
    { name: "Mr. Rizwan Ahmed", role: "Head of Sciences", subject: "Physics" },
    { name: "Ms. Fatimah Zahra", role: "Senior Coordinator", subject: "Chemistry" },
    { name: "Mr. Ali Hassan", role: "Sports Director", subject: "Physical Education" },
    { name: "Ms. Zainab Bibi", role: "Islamic Studies Lead", subject: "Theology" },
  ];

  return (
    <div className="pt-20 pb-24">
      {/* Header */}
      <section className="bg-primary py-24 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-secondary mb-6"
          >
            About Our Institute
          </motion.h1>
          <p className="text-xl text-blue-600 max-w-2xl mx-auto font-medium">
            Building a legacy of academic excellence and character in Bhimber since 1995.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {/* History */}
        <section className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 space-y-6">
            <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider">
              <History className="h-5 w-5" />
              Our History
            </div>
            <h2 className="text-3xl font-bold text-secondary">A Journey of Excellence</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Founded in 1995, the Institute of Education (IOE) started as a small community school with just 50 students. Today, it stands as a premier educational hub in Bhimber, AJK, serving over 1,200 students with state-of-the-art facilities and a commitment to holistic development.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Over the decades, we have consistently produced top-tier academic results, with our students securing prominent positions in board examinations and pursuing successful careers globally.
            </p>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-6 relative">
            <div className="aspect-square relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white z-10">
              <Image 
                src="/images/activity.png" 
                alt="Student Activity" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="aspect-square relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white mt-12">
              <Image 
                src="/images/lab.png" 
                alt="Science Lab" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary rounded-full blur-3xl opacity-40 -z-10" />
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="grid md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="p-12 bg-white rounded-3xl border border-blue-50 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="h-16 w-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8">
              <Eye className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold text-secondary mb-6">Our Vision</h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              To be a leading center of educational excellence that fosters innovation, critical thinking, and a lifelong passion for learning, preparing students to be responsible global citizens.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="p-12 bg-secondary text-white rounded-3xl shadow-sm hover:shadow-xl transition-all"
          >
            <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
            <p className="text-lg text-blue-100/80 leading-relaxed">
              To provide a nurturing environment where every student receives a balanced education, emphasizing academic rigor, moral values, and extracurricular growth to excel in the 21st century.
            </p>
          </motion.div>
        </section>

        {/* Faculty Grid */}
        <section>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider mb-4">
              <Users className="h-5 w-5" />
              Our Faculty
            </div>
            <h2 className="text-4xl font-bold text-secondary">Meet the Educators</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-blue-100 shadow-sm text-center hover:scale-105 transition-transform"
              >
                <div className="w-32 h-32 mx-auto bg-slate-100 rounded-full mb-6 flex items-center justify-center">
                  <Users size={64} className="text-slate-300" />
                </div>
                <h4 className="text-xl font-bold text-secondary">{member.name}</h4>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-sm font-bold rounded-full">
                  {member.subject}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
