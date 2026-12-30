import React from 'react';
import { motion } from 'framer-motion';
import ScrollStack, { ScrollStackItem } from './ScrollStack';

interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  githubUrl: string;
  tech: string[];
  metrics: { label: string; value: string }[];
}

const projects: Project[] = [
  {
    number: '01',
    title: 'PQC Migration Advisor',
    category: 'POST-QUANTUM SECURITY / CODE ANALYSIS',
    description:
      'Scans Python, Java and JavaScript code for cryptography that quantum computers could break, ranks the findings by risk and suggests post-quantum replacements with reviewable patches.',
    githubUrl: 'https://github.com/tarunsaxena2/PQC',
    tech: ['Python', 'Streamlit', 'AST Analysis', 'Docker'],
    metrics: [
      { label: 'SCANS', value: 'Python / Java / JS' },
      { label: 'OUTPUT', value: 'Risk Score + Patches' },
      { label: 'TYPE', value: 'Final-Year Project' },
    ],
  },
  {
    number: '02',
    title: 'ColdTrust',
    category: 'IOT / AI COLD-STORAGE MONITORING',
    description:
      'A working prototype that monitors cold-storage chambers, learns their normal behaviour and raises early Hindi alerts, with tamper-evident storage certificates. Runs on simulated sensor data, with an ESP32 node for real hardware.',
    githubUrl: 'https://github.com/tarunsaxena2/coldTrust',
    tech: ['Python', 'FastAPI', 'scikit-learn', 'SQLite', 'ESP32', 'Docker'],
    metrics: [
      { label: 'MODEL', value: 'Isolation Forest' },
      { label: 'ALERTS', value: 'Watch → Warning → Critical' },
      { label: 'INTEGRITY', value: 'SHA-256 Hash Chain' },
    ],
  },
  {
    number: '03',
    title: 'PQC Audio Steganography',
    category: 'CRYPTOGRAPHY / STEGANOGRAPHY',
    description:
      'Hides an encrypted file inside a WAV recording, using ML-KEM for post-quantum key exchange and authenticated encryption, with a measurement dashboard.',
    githubUrl: 'https://github.com/tarunsaxena2/PQC-Final',
    tech: ['Python', 'ML-KEM', 'HKDF', 'DCT / QIM', 'Streamlit'],
    metrics: [
      { label: 'KEY EXCHANGE', value: 'ML-KEM (FIPS 203)' },
      { label: 'CARRIER', value: '16-bit Mono WAV' },
      { label: 'HIDING', value: 'Keyed DCT QIM' },
    ],
  },
  {
    number: '04',
    title: 'Smart Cab Booking',
    category: 'FULL-STACK / REAL-TIME',
    description:
      'A college project covering the full ride lifecycle for customers, drivers and admins: server-side fares, live tracking, OTP-verified ride start, SOS and test-mode payments.',
    githubUrl: 'https://github.com/tarunsaxena2/smart-cab-booking',
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'Socket.IO', 'Razorpay'],
    metrics: [
      { label: 'REAL-TIME', value: 'Socket.IO' },
      { label: 'SAFETY', value: 'OTP + SOS' },
      { label: 'PAYMENTS', value: 'Razorpay Test Mode' },
    ],
  },
  {
    number: '05',
    title: 'Dynamic Pricing Agent',
    category: 'REINFORCEMENT LEARNING',
    description:
      'An autonomous dynamic pricing agent for the travel and hospitality industry, trained with Reinforcement Learning (DQN) to outperform heuristic pricing baselines in mean episodic revenue across simulated booking seasons.',
    githubUrl: 'https://github.com/tarunsaxena2/Travel-Hospitality-Autonomous-Pricing-Agent-via-Reinforcement-Learning',
    tech: ['Python', 'Gymnasium', 'PyTorch', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Streamlit'],
    metrics: [
      { label: 'ALGORITHM', value: 'DQN' },
      { label: 'BENCHMARK', value: 'Heuristic Baselines' },
      { label: 'METRIC', value: 'Episodic Revenue' },
    ],
  },
  {
    number: '06',
    title: 'Railway IT Asset Management System',
    category: 'FULL-STACK / ASSET TRACKING',
    description:
      'A web-based system to manage, distribute, track, and verify IT assets used within railway departments — a centralized platform for asset records, assignment, QR-code generation, scanning, and digital certificates.',
    githubUrl: 'https://github.com/tarunsaxena2/Railway-IT-Assest-system',
    tech: ['Next.js', 'React.js', 'JavaScript', 'CSS', 'Lucide React Icons', 'MySQL', 'MySQL2'],
    metrics: [
      { label: 'FEATURE', value: 'QR Code Tracking' },
      { label: 'OUTPUT', value: 'Digital Certificates' },
      { label: 'DATABASE', value: 'MySQL' },
    ],
  },
  {
    number: '07',
    title: 'Contextual Predictive Maintenance',
    category: 'IOT / MACHINE LEARNING',
    description:
      'A machine learning-based predictive maintenance system for manufacturing and automotive use, integrating IoT sensor data and contextual information to predict equipment failures with improved accuracy and reliability.',
    githubUrl: 'https://github.com/tarunsaxena2/predictive-maintance-iot',
    tech: ['Python', 'Flask', 'TensorFlow Lite', 'MQTT', 'ESP32', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Pandas', 'NumPy'],
    metrics: [
      { label: 'MODEL', value: 'TensorFlow Lite' },
      { label: 'PROTOCOL', value: 'MQTT / ESP32' },
      { label: 'GOAL', value: 'Failure Prediction' },
    ],
  },
  {
    number: '08',
    title: 'AMC System — NRC Agra',
    category: 'FULL-STACK / OPS PLATFORM',
    description:
      'A web application to streamline maintenance complaint management for North Central Railway, with automated complaint tracking, technician assignment, and efficient issue resolution.',
    githubUrl: 'https://github.com/tarunsaxena2/Railway-AMC',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Git', 'GitHub'],
    metrics: [
      { label: 'DOMAIN', value: 'Railway Maintenance' },
      { label: 'WORKFLOW', value: 'Registration → Resolution' },
      { label: 'DATABASE', value: 'PostgreSQL' },
    ],
  },
  {
    number: '09',
    title: 'Secure Video Steganography',
    category: 'CRYPTOGRAPHY / RESEARCH',
    description:
      'A reimplementation of a RAAICON 2025 paper that encrypts a message with RSA and hides it in selected video frames using randomized XOR-LSB embedding.',
    githubUrl: 'https://github.com/tarunsaxena2/Secure-Video-Steganography',
    tech: ['Python', 'Streamlit', 'RSA', 'SHA-256', 'FFV1'],
    metrics: [
      { label: 'CIPHER', value: 'RSA' },
      { label: 'METHOD', value: 'XOR-LSB' },
      { label: 'CHECK', value: 'CRC32 Integrity' },
    ],
  },
  {
    number: '10',
    title: 'Smart Crop Recommendation System',
    category: 'MACHINE LEARNING',
    description:
      'A machine learning-powered web application that suggests the most suitable crop to grow based on environmental and soil parameters, designed to help farmers and agronomists make informed decisions.',
    githubUrl: 'https://github.com/tarunsaxena2/Smart-Crop-Recommendation-System',
    tech: ['Flask', 'Python', 'scikit-learn (Decision Tree)', 'Pandas', 'NumPy', 'joblib', 'HTML'],
    metrics: [
      { label: 'MODEL', value: 'Decision Tree' },
      { label: 'INPUT', value: 'Soil & Climate Data' },
      { label: 'USERS', value: 'Farmers & Agronomists' },
    ],
  },
  {
    number: '11',
    title: 'Chatbot',
    category: 'AI / GENERATIVE AI',
    description:
      'An AI chatbot built with the OpenAI API to generate real-time, human-like responses, offering an interactive and responsive conversational experience.',
    githubUrl: 'https://github.com/tarunsaxena2/Chatbot',
    tech: ['Python', 'OpenAI API', 'Generative AI'],
    metrics: [
      { label: 'ENGINE', value: 'OpenAI API' },
      { label: 'TYPE', value: 'Conversational AI' },
      { label: 'OUTPUT', value: 'Real-time Responses' },
    ],
  },
  {
    number: '12',
    title: 'Image Steganography',
    category: 'CRYPTOGRAPHY / RESEARCH',
    description:
      'Implements the techniques from an ISCON 2023 paper to hide text in images, comparing LSB and RSA-based methods using MSE and PSNR.',
    githubUrl: 'https://github.com/tarunsaxena2/Final-Year-project-part1',
    tech: ['Python', 'Pillow', 'NumPy', 'RSA', 'Streamlit'],
    metrics: [
      { label: 'METHODS', value: 'LSB / RSA + LSB' },
      { label: 'METRICS', value: 'MSE / PSNR' },
      { label: 'INPUT', value: 'Text + Image' },
    ],
  },
];

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="work"
      className="relative w-full bg-black text-[#E8DFD8] font-sans selection:bg-[#cbb59d] selection:text-black pt-20 pb-32 px-6 sm:px-12 lg:px-20"
    >
      {/* Studio Ambient Glows */}
      <div className="absolute top-1/4 left-1/3 w-[36rem] h-[36rem] bg-[#D4AF37]/5 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#8C6D4F]/5 rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-5"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#D4AF37]"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            02 / FEATURED WORK
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#D4AF37]/80 via-[#8C6D4F]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#D5CBC0] to-[#605448] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              SELECTED WORKS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#F7E7C4] via-[#C99E5D] to-[#543B1A] drop-shadow-[0_8px_25px_rgba(201,158,93,0.35)]">
              ENGINEERED VALUE.
            </span>
          </h2>

          <p
            className="text-xs sm:text-sm font-light text-[#A8988B] max-w-sm mt-4 md:mt-0 leading-relaxed"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            Scroll down to unfold the project cards. Each one was built to solve a real operational or research problem.
          </p>
        </motion.div>

        {/* React Bits Stacking Deck */}
        <ScrollStack
          itemDistance={20}
          itemScale={0.035}
          itemStackDistance={28}
          stackPosition="15%"
          scaleEndPosition="6%"
          baseScale={0.88}
          useWindowScroll={true}
        >
          {projects.map((project) => (
            <ScrollStackItem key={project.title}>
              <div className="relative w-full rounded-2xl border border-[#8C6D4F]/50 bg-[#0E0C0A] p-8 sm:p-12 shadow-[0_25px_70px_rgba(0,0,0,0.98)] group overflow-hidden transition-colors duration-500 hover:border-[#D4AF37]">

                {/* Top Gold Border Light Flare */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent" />

                {/* Corner Minimal L-Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors" />

                {/* Big Background Watermark Number */}
                <span
                  className="absolute -bottom-6 -right-3 text-8xl sm:text-9xl font-bold text-[#EAD8C7]/5 select-none pointer-events-none leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {project.number}
                </span>

                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">

                  {/* Left Column (7 Cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <span className="text-xs font-mono font-bold text-[#D4AF37]">
                          {project.number} //
                        </span>
                        <span className="text-[10.5px] font-mono tracking-[0.25em] uppercase text-[#A8988B]">
                          {project.category}
                        </span>
                      </div>

                      <h3
                        className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-4 group-hover:text-[#F7E7C4] transition-colors uppercase leading-[0.9]"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="text-xs sm:text-sm md:text-[14px] font-light text-[#BDB0A4] leading-[1.85] tracking-wide mb-8 max-w-2xl"
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {project.description}
                      </p>
                    </div>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2 pt-6 border-t border-[#8C6D4F]/25">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-[10px] font-medium tracking-[0.16em] uppercase rounded-sm border border-[#8C6D4F]/40 bg-[#16120E] text-[#E8D7C5] group-hover:border-[#D4AF37]/50 transition-all duration-300"
                          style={{ fontFamily: "'Montserrat', sans-serif" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-6 lg:border-l lg:border-[#8C6D4F]/25">
                    <div className="space-y-3">
                      <span className="text-[9.5px] font-mono tracking-[0.25em] uppercase text-[#8C6D4F] block mb-2">
                        // PROJECT DETAILS
                      </span>
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3.5 rounded-sm border border-[#8C6D4F]/25 bg-[#050403] flex items-center justify-between"
                        >
                          <span className="text-[10px] font-mono text-[#A8988B]">
                            {m.label}
                          </span>
                          <span className="text-[11px] font-mono font-medium text-[#F7E7C4]">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-3 px-6 py-3.5 border border-[#8C6D4F] bg-[#16120E] hover:border-[#D4AF37] hover:bg-[#D4AF37] text-[#EAD8C7] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.1)]"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      <span>VIEW ON GITHUB</span>
                      <span className="text-xs">↗</span>
                    </a>
                  </div>

                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>

      </div>
    </section>
  );
};

export default ProjectsSection;
