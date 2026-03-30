"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Users, Trophy, Calendar } from "lucide-react";
import NewsTicker from "@/components/NewsTicker";

export default function Home() {
  const stats = [
    { label: "Students", value: "1200+", icon: Users },
    { label: "Faculty Members", value: "85+", icon: BookOpen },
    { label: "Board Toppers", value: "45+", icon: Trophy },
    { label: "Events Yearly", value: "30+", icon: Calendar },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center bg-ioe-gradient overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero.png" 
            alt="IOE Campus" 
            fill 
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary text-secondary text-sm font-black tracking-wide uppercase mb-6 shadow-sm border border-blue-100">
              Welcome to the Institute of Education
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-secondary leading-none mb-8 tracking-tighter">
              Nurturing <span className="text-blue-600">Excellence</span> <br/>
              & Character
            </h1>
            <p className="text-xl md:text-2xl text-slate-700 mb-10 leading-relaxed max-w-xl font-medium">
              A premier educational institute in Bhimber, AJK, preparing the next generation of global leaders with values and vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center px-10 py-5 bg-secondary text-white rounded-2xl font-bold text-xl shadow-2xl hover:bg-accent transition-all hover:-translate-y-1 active:scale-95"
              >
                Enroll Now
                <ArrowRight className="ml-3 h-6 w-6" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-10 py-5 bg-white text-secondary border-2 border-blue-100 rounded-2xl font-bold text-xl hover:border-accent hover:bg-blue-50 transition-all shadow-md active:scale-95"
              >
                Explore More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* News Ticker */}
      <div className="relative z-20">
        <NewsTicker />
      </div>

      {/* Stats Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center p-10 bg-blue-50/50 rounded-[2.5rem] border border-blue-100/50 hover:border-blue-200 hover:bg-white hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="h-16 w-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    <stat.icon className="h-8 w-8 text-secondary" />
                </div>
                <div className="text-5xl font-black text-secondary mb-2 tracking-tight">{stat.value}</div>
                <div className="text-blue-600 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose IOE / Highlights */}
      <section className="py-32 bg-secondary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-10 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-black mb-6">Why Choose IOE?</h2>
                <p className="text-blue-200 max-w-2xl mx-auto text-lg italic">
                    "Since 1995, we have been the benchmark for quality education in the region."
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { title: "Academic Excellence", desc: "Consistently topping board examinations in AJK for decades." },
                    { title: "Modern Facilities", desc: "Equipped with state-of-the-art computer labs and science laboratories." },
                    { title: "Holistic Growth", desc: "Emphasis on moral values, sports, and extracurricular leadership." }
                ].map((item, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.2 }}
                        className="p-10 bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl hover:bg-white/10 transition-all"
                    >
                        <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                        <p className="text-blue-100/70 leading-relaxed">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
          </div>
      </section>

      {/* Principal's Message */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:w-1/2 relative"
            >
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(30,58,138,0.2)] relative z-10 border-[12px] border-white">
                 <Image 
                    src="/images/principal.png" 
                    alt="Principal Muhammad Salim" 
                    fill 
                    className="object-cover"
                 />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary opacity-30 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent opacity-20 rounded-full blur-3xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2 space-y-8"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-50 text-secondary rounded-full font-bold text-sm uppercase tracking-widest">
                <Users size={18} />
                School Leadership
              </div>
              <h2 className="text-5xl font-black text-secondary leading-none">
                A Message from the <span className="text-blue-600 block sm:inline italic">Principal</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed italic font-medium relative">
                <span className="text-7xl text-blue-100 absolute -top-10 -left-8 -z-10 font-serif">"</span>
                "Our mission at IOE is to provide an environment where every student can discover their full potential. We don't just teach curricula; we build leaders who carry the values of integrity, excellence, and community service wherever they go."
              </p>
              <div className="pt-8 border-t-2 border-blue-50">
                <div className="text-3xl font-black text-secondary">Prof. Muhammad Salim</div>
                <div className="text-blue-600 font-black tracking-widest uppercase text-sm mt-1">Principal, Institute of Education</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-32 bg-blue-50/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-wider mb-4">
               <span className="h-1.5 w-1.5 rounded-full bg-accent" />
               Voices of IOE
               <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-secondary">What Parents Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Kamran Shahzad", 
                role: "Parent of Grade 8 Student", 
                text: "The transformation in my son's confidence and academic performance since joining IOE has been remarkable. The teachers truly care about individual growth."
              },
              { 
                name: "Sobia Malik", 
                role: "Parent of Primary Student", 
                text: "We chose IOE for its focus on both modern education and traditional values. It's the best decision we've made for our children's future."
              },
              { 
                name: "Dr. Farhan Ali", 
                role: "Alumnus & Parent", 
                text: "As an alumnus, I knew exactly where to send my daughter. IOE continues to uphold the high standards of excellence it set decades ago."
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2rem] border border-blue-50 shadow-xl shadow-blue-900/5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-5 w-5 text-amber-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed italic mb-8">"{testimonial.text}"</p>
                </div>
                <div className="pt-6 border-t border-blue-50">
                  <div className="font-bold text-secondary">{testimonial.name}</div>
                  <div className="text-xs font-black text-blue-500 uppercase tracking-widest mt-1">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

