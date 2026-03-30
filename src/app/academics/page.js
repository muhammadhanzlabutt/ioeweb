"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Book, GraduationCap, School, Calendar, ArrowRightCircle } from "lucide-react";

export default function Academics() {
  const programs = [
    {
      title: "Primary Education",
      level: "Grade 1 - 5",
      description: "A foundational stage focusing on literacy, numeracy, and social-emotional growth through play-based and structured learning.",
      subjects: ["English", "Mathematics", "Urdu", "Science", "Islamiyat", "Arts"],
      icon: School,
      color: "bg-blue-50 text-blue-700",
    },
    {
      title: "Secondary Education",
      level: "Grade 6 - 10",
      description: "Rigorous academic preparation for Board Examinations with a focus on analytical thinking and career orientation.",
      subjects: ["Physics", "Chemistry", "Biology", "Computer Science", "General Math", "Pakistan Studies"],
      icon: Book,
      color: "bg-secondary text-white",
    },
    {
      title: "Higher Secondary",
      level: "Grade 11 - 12",
      description: "Specialized streams in Pre-Medical, Pre-Engineering, and ICT to prepare students for top-tier universities.",
      subjects: ["Advanced Sciences", "Mathematics", "Statistics", "Economics", "Information Technology"],
      icon: GraduationCap,
      color: "bg-accent text-white",
    },
  ];

  const calendarEvents = [
    { date: "April 15", month: "2026", event: "New Academic Session Starts", type: "Academic" },
    { date: "May 22", month: "2026", event: "Annual Sports Gala", type: "Extra-curricular" },
    { date: "June 10", month: "2026", event: "First Term Examinations", type: "Exam" },
    { date: "August 14", month: "2026", event: "Independence Day Celebration", type: "Holiday/Event" },
    { date: "Sept 05", month: "2026", event: "Teachers' Day", type: "Event" },
  ];

  return (
    <div className="pt-0 pb-24">
      {/* Header */}
      <section className="relative h-[60vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/activity.png" 
            alt="Academic Excellence at IOE" 
            fill 
            className="object-cover opacity-30"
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
            Academic Excellence
          </motion.h1>
          <p className="text-2xl text-blue-100 max-w-2xl mx-auto font-medium">
            Discover a comprehensive curriculum designed to inspire and challenge students at every stage.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {/* Curriculums */}
        <section className="mt-20">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary mb-4">Our Curriculum</h2>
            <div className="w-24 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-sm hover:shadow-2xl transition-all"
              >
                <div className={`h-16 w-16 ${program.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg`}>
                  <program.icon className="h-8 w-8" />
                </div>
                <div className="mb-6">
                  <span className="text-sm font-bold text-accent uppercase tracking-widest">{program.level}</span>
                  <h3 className="text-2xl font-black text-secondary mt-1">{program.title}</h3>
                </div>
                <p className="text-slate-600 mb-8 leading-relaxed">{program.description}</p>
                
                <div className="space-y-4">
                  <h4 className="text-sm font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                    <ArrowRightCircle className="h-4 w-4 text-accent" />
                    Key Subjects
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject) => (
                      <span key={subject} className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-full border border-slate-100">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* School Calendar */}
        <section className="bg-ioe-gradient rounded-[3rem] p-12 lg:p-20 border border-blue-50 overflow-hidden relative">
          <div className="flex flex-col lg:flex-row gap-16 relative z-10">
            <div className="lg:w-1/3">
              <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider mb-6">
                <Calendar className="h-6 w-6" />
                School Calendar
              </div>
              <h2 className="text-4xl font-black text-secondary mb-8 leading-tight">Key Dates & Events 2026</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Stay updated with our academic activities, holidays, and extracurricular programs throughout the year. 
              </p>
              <button 
                onClick={() => alert("Calendar PDF coming soon...")}
                className="px-8 py-4 bg-secondary text-white rounded-xl font-bold hover:bg-accent transition-all shadow-lg"
              >
                Download Full Calendar
              </button>
            </div>

            <div className="lg:w-2/3 space-y-4">
              {calendarEvents.map((event, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl border border-blue-50 flex items-center gap-8 shadow-sm"
                >
                  <div className="text-center w-24 shrink-0">
                    <div className="text-2xl font-black text-secondary">{event.date.split(" ")[1]}</div>
                    <div className="text-sm font-bold text-blue-600 uppercase tracking-tighter">{event.date.split(" ")[0]} {event.month}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-xl font-bold text-secondary mb-1">{event.event}</div>
                    <span className="text-xs font-bold px-2 py-0.5 bg-blue-50 text-blue-700 rounded uppercase tracking-widest">{event.type}</span>
                  </div>
                  <div className="hidden sm:block">
                    <ArrowRightCircle className="h-6 w-6 text-slate-200" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 h-full w-1/3 bg-primary opacity-30 -skew-x-12 translate-x-20 z-0" />
        </section>
      </div>
    </div>
  );
}
