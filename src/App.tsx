/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, BookOpen, GraduationCap, Sparkles } from 'lucide-react';

export default function App() {
  const surveyUrl = "https://forms.gle/3wwgVZAA4GU41PYY9";

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col md:flex-row font-sans text-gray-900">
      {/* Left Column - Content */}
      <div className="w-full md:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-xl mx-auto md:mx-0"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium text-sm mb-8 border border-blue-100">
            <Sparkles className="w-4 h-4" />
            <span>Spring 2026 Survey</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
            Help shape your <span className="text-blue-600">student experience</span>.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
            We want to hear from you! Your feedback directly influences campus life, academic resources, and student support services. It only takes 3 minutes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={surveyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-blue-600/20 hover:-translate-y-0.5 active:translate-y-0"
            >
              Take the Survey
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200 flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>100% Anonymous</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>For all students</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column - Visual */}
      <div className="w-full md:w-1/2 bg-blue-600 relative overflow-hidden min-h-[400px] md:min-h-screen">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-indigo-900/90"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="absolute inset-0 flex items-center justify-center p-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 p-8 rounded-3xl max-w-md text-white shadow-2xl"
          >
            <h3 className="text-2xl font-semibold mb-4">Why participate?</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-1 rounded-full mt-1">
                  <ArrowRight className="w-4 h-4" />
                </div>
                <p className="text-blue-50">Improve campus facilities and study spaces</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-1 rounded-full mt-1">
                  <ArrowRight className="w-4 h-4" />
                </div>
                <p className="text-blue-50">Enhance academic advising and support</p>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-white/20 p-1 rounded-full mt-1">
                  <ArrowRight className="w-4 h-4" />
                </div>
                <p className="text-blue-50">Guide future student life initiatives</p>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
