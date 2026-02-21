/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Home, 
  Info, 
  List, 
  FileText, 
  CheckCircle, 
  HelpCircle, 
  Send, 
  ChevronRight, 
  Menu, 
  X,
  GraduationCap,
  Award,
  Book,
  PenTool,
  Clock,
  User,
  School,
  ArrowRight,
  Check,
  AlertCircle
} from 'lucide-react';

// --- Types ---
type Section = 'home' | 'topics' | 'objectives' | 'guide' | 'material' | 'examples' | 'conclusion' | 'quiz' | 'discussion';

interface Question {
  id: number;
  type: 'mc' | 'mcc' | 'sa' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  explanation: string;
  maxPoints: number;
}

// --- Data ---
const QUESTIONS: Question[] = [
  // 15 Multiple Choice (1 pt each)
  { id: 1, type: 'mc', question: "What is the main purpose of a Recount Text?", options: ["To describe a person", "To retell past events", "To persuade someone", "To explain how to make something"], correctAnswer: "To retell past events", explanation: "Recount text aims to inform or entertain the audience by retelling past experiences.", maxPoints: 1 },
  { id: 2, type: 'mc', question: "Which part of Recount Text introduces who, where, and when?", options: ["Events", "Re-orientation", "Orientation", "Conclusion"], correctAnswer: "Orientation", explanation: "Orientation provides the background information needed to understand the text (who, where, when).", maxPoints: 1 },
  { id: 3, type: 'mc', question: "What tense is primarily used in Recount Text?", options: ["Simple Present Tense", "Simple Future Tense", "Simple Past Tense", "Present Continuous Tense"], correctAnswer: "Simple Past Tense", explanation: "Since it tells about past events, Simple Past Tense is the main language feature.", maxPoints: 1 },
  { id: 4, type: 'mc', question: "Which of these is a temporal conjunction?", options: ["Beautifully", "Then", "Because", "Under"], correctAnswer: "Then", explanation: "Temporal conjunctions like 'then', 'after that', and 'finally' show the sequence of events.", maxPoints: 1 },
  { id: 5, type: 'mc', question: "A personal recount is usually written in...", options: ["First person (I, we)", "Second person (You)", "Third person (He, she, they)", "Passive voice"], correctAnswer: "First person (I, we)", explanation: "Personal recounts involve the writer's own experience, so 'I' or 'we' is used.", maxPoints: 1 },
  { id: 6, type: 'mc', question: "What is the last part of a Recount Text called?", options: ["Orientation", "Events", "Re-orientation", "Introduction"], correctAnswer: "Re-orientation", explanation: "Re-orientation is an optional closing statement or personal comment about the events.", maxPoints: 1 },
  { id: 7, type: 'mc', question: "Which verb is an 'action verb' in the past form?", options: ["Is", "Was", "Went", "Thinking"], correctAnswer: "Went", explanation: "Action verbs describe physical or mental actions. 'Went' is the past form of 'go'.", maxPoints: 1 },
  { id: 8, type: 'mc', question: "Which of the following is an example of a Factual Recount?", options: ["My holiday in Bali", "A police report of an accident", "A story about a talking dragon", "My dream last night"], correctAnswer: "A police report of an accident", explanation: "Factual recounts record the particulars of an incident (e.g., news, reports).", maxPoints: 1 },
  { id: 9, type: 'mc', question: "In the sentence 'We arrived at the museum at 10 AM', 'at 10 AM' is an...", options: ["Adverb of place", "Adverb of time", "Action verb", "Conjunction"], correctAnswer: "Adverb of time", explanation: "It indicates when the event happened.", maxPoints: 1 },
  { id: 10, type: 'mc', question: "What do we call the middle part of a Recount Text that lists what happened?", options: ["Orientation", "Events", "Re-orientation", "Resolution"], correctAnswer: "Events", explanation: "Events are a series of happenings, usually in chronological order.", maxPoints: 1 },
  { id: 11, type: 'mc', question: "Which sentence is in Simple Past Tense?", options: ["I am eating bread.", "I will go to school.", "I bought a new book yesterday.", "I have finished my work."], correctAnswer: "I bought a new book yesterday.", explanation: "'Bought' is the V2 (past form) of 'buy'.", maxPoints: 1 },
  { id: 12, type: 'mc', question: "Which conjunction shows the end of a sequence?", options: ["First", "Next", "After that", "Finally"], correctAnswer: "Finally", explanation: "'Finally' is used to signal the last event in a sequence.", maxPoints: 1 },
  { id: 13, type: 'mc', question: "Personal Recount aims to...", options: ["Give instructions", "Share a personal experience", "Argue a point", "Describe a scientific process"], correctAnswer: "Share a personal experience", explanation: "It's about the writer's own life and feelings.", maxPoints: 1 },
  { id: 14, type: 'mc', question: "Which of these is NOT a language feature of Recount Text?", options: ["Action verbs", "Simple Past Tense", "Imperative sentences", "Temporal conjunctions"], correctAnswer: "Imperative sentences", explanation: "Imperative sentences are features of Procedure Text, not Recount.", maxPoints: 1 },
  { id: 15, type: 'mc', question: "The structure 'Orientation - Events - Re-orientation' is for...", options: ["Narrative Text", "Report Text", "Recount Text", "Descriptive Text"], correctAnswer: "Recount Text", explanation: "This is the standard generic structure of Recount Text.", maxPoints: 1 },

  // 5 Multiple Choice Complex (Select 3 correct, 3 pts each)
  { id: 16, type: 'mcc', question: "Select 3 correct language features of Recount Text:", options: ["Using Simple Past Tense", "Using Action Verbs", "Using Temporal Conjunctions", "Using Present Continuous"], correctAnswer: ["Using Simple Past Tense", "Using Action Verbs", "Using Temporal Conjunctions"], explanation: "Recount text uses past tense, action verbs, and temporal conjunctions to sequence events.", maxPoints: 3 },
  { id: 17, type: 'mcc', question: "Select 3 types of Recount Text:", options: ["Personal Recount", "Factual Recount", "Imaginative Recount", "Analytical Recount"], correctAnswer: ["Personal Recount", "Factual Recount", "Imaginative Recount"], explanation: "The three main types are Personal, Factual, and Imaginative.", maxPoints: 3 },
  { id: 18, type: 'mcc', question: "Select 3 components of the Orientation section:", options: ["Who was involved", "Where it happened", "When it happened", "How it ended"], correctAnswer: ["Who was involved", "Where it happened", "When it happened"], explanation: "Orientation sets the scene: Who, Where, and When.", maxPoints: 3 },
  { id: 19, type: 'mcc', question: "Select 3 examples of Temporal Conjunctions:", options: ["Then", "After that", "Finally", "Because"], correctAnswer: ["Then", "After that", "Finally"], explanation: "Then, after that, and finally are used to order events.", maxPoints: 3 },
  { id: 20, type: 'mcc', question: "Select 3 examples of Action Verbs in past form:", options: ["Walked", "Ate", "Played", "Beautiful"], correctAnswer: ["Walked", "Ate", "Played"], explanation: "Walked, ate, and played are past action verbs. 'Beautiful' is an adjective.", maxPoints: 3 },

  // 5 Short Answer (2 pts each)
  { id: 21, type: 'sa', question: "What is the English term for 'Urutan Peristiwa' in Recount Text structure?", correctAnswer: "Events", explanation: "The sequence of happenings is called 'Events'.", maxPoints: 2 },
  { id: 22, type: 'sa', question: "Change the verb 'GO' into its past form (V2).", correctAnswer: "Went", explanation: "The past form of 'go' is 'went'.", maxPoints: 2 },
  { id: 23, type: 'sa', question: "What is the term for the optional closing part of a Recount Text?", correctAnswer: "Re-orientation", explanation: "Re-orientation is the optional summary or personal comment.", maxPoints: 2 },
  { id: 24, type: 'sa', question: "Which tense is used to describe things that happened in the past?", correctAnswer: "Simple Past Tense", explanation: "Simple Past Tense is used for completed actions in the past.", maxPoints: 2 },
  { id: 25, type: 'sa', question: "What type of recount tells a story that didn't actually happen but is written as if it did?", correctAnswer: "Imaginative Recount", explanation: "Imaginative Recount uses an imaginary role to retell events.", maxPoints: 2 },

  // 5 Essay (5 pts each)
  { id: 26, type: 'essay', question: "Explain the difference between Personal Recount and Factual Recount.", explanation: "Personal Recount is about the writer's own experience (subjective), while Factual Recount records an incident objectively (e.g., news, reports).", maxPoints: 5 },
  { id: 27, type: 'essay', question: "Write 3 sentences in Simple Past Tense about your activity yesterday.", explanation: "Sentences should use V2 (e.g., I ate, I went, I studied).", maxPoints: 5 },
  { id: 28, type: 'essay', question: "Why are temporal conjunctions important in Recount Text?", explanation: "They help the reader understand the chronological order of events, making the story flow logically.", maxPoints: 5 },
  { id: 29, type: 'essay', question: "Describe the function of 'Orientation' in a Recount Text.", explanation: "It provides context (who, where, when) so the reader can follow the events that follow.", maxPoints: 5 },
  { id: 30, type: 'essay', question: "What is usually included in the 'Re-orientation' part?", explanation: "It usually contains the writer's personal opinion, feelings, or a summary of the experience.", maxPoints: 5 },
];

// --- Components ---

const Navbar = ({ activeSection, setActiveSection }: { activeSection: Section, setActiveSection: (s: Section) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems: { id: Section, label: string, icon: any }[] = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'topics', label: 'Topik', icon: List },
    { id: 'objectives', label: 'Tujuan', icon: GraduationCap },
    { id: 'guide', label: 'Cara Penggunaan', icon: Info },
    { id: 'material', label: 'Materi', icon: Book },
    { id: 'examples', label: 'Contoh', icon: FileText },
    { id: 'conclusion', label: 'Kesimpulan', icon: CheckCircle },
    { id: 'quiz', label: 'Latihan Soal', icon: PenTool },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <span className="font-extrabold text-xl tracking-tight gradient-text hidden sm:block">E-PORTAL</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  activeSection === item.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${
                    activeSection === item.id ? 'bg-primary/10 text-primary' : 'text-slate-600'
                  }`}
                >
                  <item.icon size={20} />
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [userData, setUserData] = useState({ name: '', school: '' });
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<'success' | 'error' | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection]);

  const calculateScore = () => {
    let totalPoints = 0;
    QUESTIONS.forEach((q) => {
      const ans = answers[q.id];
      if (!ans) return;

      if (q.type === 'mc') {
        if (ans === q.correctAnswer) totalPoints += 1;
      } else if (q.type === 'mcc') {
        const correctOnes = (q.correctAnswer as string[]).filter(c => (ans as string[]).includes(c)).length;
        totalPoints += correctOnes; // 1 per correct answer, max 3
      } else if (q.type === 'sa') {
        if (ans.toLowerCase().trim() === (q.correctAnswer as string).toLowerCase().trim()) totalPoints += 2;
      } else if (q.type === 'essay') {
        // For automated essay, we'll just give partial points if they wrote something substantial
        // In a real scenario, this might be self-graded or teacher-graded.
        // For this demo, we'll give 5 points if it's > 20 chars, 3 if > 10, 1 otherwise.
        if (ans.length > 20) totalPoints += 5;
        else if (ans.length > 10) totalPoints += 3;
        else totalPoints += 1;
      }
    });
    
    const score = (totalPoints / 65) * 100;
    setFinalScore(Math.round(score));
    return Math.round(score);
  };

  const handleSubmitQuiz = async () => {
    if (!userData.name || !userData.school) {
      alert('Harap isi Nama dan Asal Sekolah!');
      return;
    }

    const score = calculateScore();
    setIsSubmitted(true);
    setActiveSection('discussion');
    setIsSending(true);

    try {
      const response = await fetch('https://script.google.com/macros/s/AKfycbw41Rmh77IlmzMBLRyiTSCtK4Lw5FPzMlwqTx4F_yMo1_vn-lyS2PK7yOffwv6_oNxm9Q/exec', {
        method: 'POST',
        mode: 'no-cors', // standard for apps script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: userData.name,
          asal_sekolah: userData.school,
          nilai: score.toString()
        })
      });
      setSendResult('success');
    } catch (error) {
      console.error('Error sending data:', error);
      setSendResult('error');
    } finally {
      setIsSending(false);
    }
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-12">
            <section className="relative overflow-hidden rounded-3xl gradient-bg p-8 md:p-16 text-white text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 max-w-3xl mx-auto space-y-6"
              >
                <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-semibold tracking-wider uppercase">
                  Bahasa Inggris Kelas 8 • Semester 2
                </span>
                <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
                  E-PORTAL <br />
                  <span className="text-accent">Recount Text</span>
                </h1>
                <p className="text-lg md:text-xl text-white/80 font-medium">
                  Media Pembelajaran Digital Interaktif untuk memahami dan menyusun teks pengalaman masa lalu dengan cara yang menyenangkan.
                </p>
                <div className="flex flex-wrap justify-center gap-4 pt-4">
                  <button 
                    onClick={() => setActiveSection('material')}
                    className="px-8 py-4 bg-white text-primary rounded-2xl font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                  >
                    Mulai Belajar <ArrowRight size={20} />
                  </button>
                  <button 
                    onClick={() => setActiveSection('quiz')}
                    className="px-8 py-4 bg-primary-dark/20 backdrop-blur-md border border-white/30 text-white rounded-2xl font-bold hover:bg-white/10 transition-colors"
                  >
                    Latihan Soal
                  </button>
                </div>
              </motion.div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
            </section>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: 'Modern & Interaktif', desc: 'Desain yang responsif dan animasi yang memanjakan mata.', icon: Award },
                { title: 'Materi Lengkap', desc: 'Mulai dari definisi hingga contoh teks yang mendalam.', icon: Book },
                { title: 'Evaluasi Mandiri', desc: 'Uji kemampuanmu dengan 30 soal HOTS yang menantang.', icon: PenTool },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'topics':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">Topik Pembelajaran</h2>
              <p className="text-slate-600">Berikut adalah pokok bahasan yang akan kita pelajari dalam modul ini.</p>
            </div>
            <div className="grid gap-4">
              {[
                'Pengertian & Tujuan Komunikatif Recount Text',
                'Struktur Teks (Orientation, Events, Re-orientation)',
                'Unsur Kebahasaan (Language Features)',
                'Jenis-jenis Recount Text',
                'Analisis Contoh Teks Recount'
              ].map((topic, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold">
                    {i + 1}
                  </div>
                  <span className="text-lg font-semibold text-slate-800">{topic}</span>
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'objectives':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">Tujuan Pembelajaran</h2>
              <p className="text-slate-600">Setelah mempelajari modul ini, diharapkan siswa mampu:</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { text: 'Menjelaskan pengertian dan tujuan Recount Text dengan tepat.', icon: Check },
                { text: 'Mengidentifikasi struktur teks Recount secara akurat.', icon: Check },
                { text: 'Menganalisis language features dalam teks Recount.', icon: Check },
                { text: 'Menyusun teks Recount sederhana berdasarkan pengalaman pribadi.', icon: Check },
              ].map((obj, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white border border-slate-100 flex gap-4 items-start">
                  <div className="mt-1 bg-green-100 text-green-600 p-1 rounded-full">
                    <obj.icon size={16} />
                  </div>
                  <p className="font-medium text-slate-700">{obj.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'guide':
        return (
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center">Cara Penggunaan</h2>
            <div className="space-y-6">
              {[
                { step: 'Navigasi', desc: 'Gunakan menu di bagian atas untuk berpindah antar materi.' },
                { step: 'Pelajari Materi', desc: 'Baca dengan teliti setiap bagian materi dan perhatikan contoh yang diberikan.' },
                { step: 'Latihan Soal', desc: 'Setelah merasa paham, buka menu Latihan Soal. Isi data diri dan kerjakan 30 soal yang tersedia.' },
                { step: 'Evaluasi', desc: 'Selesaikan soal dan klik "Kirim" untuk melihat nilai dan pembahasan.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">
                    {i + 1}
                  </div>
                  <div className="pt-1">
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{item.step}</h4>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'material':
        return (
          <div className="max-w-4xl mx-auto space-y-12 pb-12">
            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm">
                <Book size={16} /> Bagian 1
              </div>
              <h2 className="text-4xl font-black text-slate-900">Pengertian Recount Text</h2>
              <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
                <p className="text-lg text-slate-700 leading-relaxed">
                  <span className="font-bold text-primary">Recount Text</span> is a text that retells events or experiences in the past. 
                  Its purpose is to either inform or to entertain the audience. There is no complication among the participants and that differentiates from narrative text.
                </p>
                <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-primary">
                  <h4 className="font-bold text-slate-900 mb-2">Tujuan Komunikatif:</h4>
                  <ul className="list-disc list-inside text-slate-600 space-y-1">
                    <li>To retell past events (Menceritakan kembali kejadian masa lalu)</li>
                    <li>To inform the reader (Memberi informasi kepada pembaca)</li>
                    <li>To entertain the reader (Menghibur pembaca)</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-secondary/10 text-secondary font-bold text-sm">
                <List size={16} /> Bagian 2
              </div>
              <h2 className="text-4xl font-black text-slate-900">Struktur Teks (Generic Structure)</h2>
              <div className="grid gap-6">
                {[
                  { title: 'Orientation', desc: 'It gives the readers the background information needed to understand the text, such as who was involved, where it happened, and when it happened.' },
                  { title: 'Events', desc: 'A series of events, ordered in a chronological sequence. This is the core of the recount text.' },
                  { title: 'Re-orientation', desc: 'A personal comment about the event or what happened in the end. This part is optional.' },
                ].map((part, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
                    <h4 className="text-2xl font-bold text-slate-900 mb-3">{part.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{part.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-accent/10 text-accent font-bold text-sm">
                <PenTool size={16} /> Bagian 3
              </div>
              <h2 className="text-4xl font-black text-slate-900">Language Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: 'Simple Past Tense', desc: 'Using past verbs (e.g., went, ate, studied, was, were).' },
                  { title: 'Action Verbs', desc: 'Verbs that show physical activity (e.g., ran, jumped, bought).' },
                  { title: 'Temporal Conjunction', desc: 'Connectors to show sequence (e.g., then, after that, finally).' },
                  { title: 'Specific Participants', desc: 'Focusing on specific people involved (e.g., I, my family, the police).' },
                ].map((feature, i) => (
                  <div key={i} className="p-6 rounded-3xl bg-slate-900 text-white space-y-2">
                    <h4 className="text-xl font-bold text-accent">{feature.title}</h4>
                    <p className="text-slate-300">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm">
                <Award size={16} /> Bagian 4
              </div>
              <h2 className="text-4xl font-black text-slate-900">Jenis Recount Text</h2>
              <div className="grid gap-4">
                {[
                  { type: 'Personal Recount', desc: 'Retelling an activity that the writer has been personally involved in.' },
                  { type: 'Factual Recount', desc: 'Recording the particulars of an incident (e.g., police report, news, historical events).' },
                  { type: 'Imaginative Recount', desc: 'Taking on an imaginary role and giving details of events (e.g., a day in the life of a pirate).' },
                ].map((item, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 flex gap-4">
                    <div className="w-2 bg-indigo-500 rounded-full"></div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900">{item.type}</h4>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );

      case 'examples':
        return (
          <div className="max-w-4xl mx-auto space-y-12 pb-12">
            <h2 className="text-4xl font-black text-slate-900 text-center">Contoh Teks Recount</h2>
            
            <div className="space-y-12">
              {/* Example 1 */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50">
                  <h3 className="text-2xl font-bold text-slate-900">Contoh 1: My Holiday in Bali (Personal Recount)</h3>
                </div>
                <div className="p-8 space-y-6">
                  <img src="https://picsum.photos/seed/bali/800/400" alt="Bali" className="w-full h-64 object-cover rounded-2xl" referrerPolicy="no-referrer" />
                  <div className="space-y-4 text-slate-700 leading-relaxed">
                    <p><span className="font-bold text-primary">[Orientation]</span> Last month, my family and I went to Bali for a holiday. We stayed at a beautiful hotel near Kuta Beach.</p>
                    <p><span className="font-bold text-primary">[Events]</span> On the first day, we went to the beach and played with the sand. The weather was very hot, but we enjoyed it. In the afternoon, we had a delicious seafood dinner at Jimbaran. On the second day, we visited Tanah Lot Temple and took many pictures. The sunset was amazing.</p>
                    <p><span className="font-bold text-primary">[Re-orientation]</span> We felt very happy because it was a great holiday. I hope we can go there again next year.</p>
                  </div>
                </div>
              </div>

              {/* Example 2 */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50">
                  <h3 className="text-2xl font-bold text-slate-900">Contoh 2: A Visit to the Museum (Short)</h3>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4 text-slate-700 leading-relaxed">
                    <p><span className="font-bold text-secondary">[Orientation]</span> Yesterday, my class visited the National Museum in Jakarta.</p>
                    <p><span className="font-bold text-secondary">[Events]</span> We arrived there at 9 AM. First, we saw many ancient statues and traditional clothes. Then, our teacher explained the history of Indonesia. Finally, we had lunch together in the museum garden.</p>
                    <p><span className="font-bold text-secondary">[Re-orientation]</span> It was an educational trip and I learned a lot of new things.</p>
                  </div>
                </div>
              </div>

              {/* Example 3 */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50">
                  <h3 className="text-2xl font-bold text-slate-900">Contoh 3: The Battle of Surabaya (Factual Recount)</h3>
                </div>
                <div className="p-8 space-y-6">
                  <div className="space-y-4 text-slate-700 leading-relaxed">
                    <p><span className="font-bold text-accent">[Orientation]</span> The Battle of Surabaya was fought between pro-independence Indonesian soldiers and British and British Indian troops as a part of the Indonesian National Revolution.</p>
                    <p><span className="font-bold text-accent">[Events]</span> The peak of the battle was on 10 November 1945. The battle started after the death of Brigadier Mallaby. The British launched a massive attack from the sea, air, and land. However, the Indonesians fought bravely to defend their city. Many people died in this battle, and the city was heavily damaged.</p>
                    <p><span className="font-bold text-accent">[Re-orientation]</span> This battle is now remembered as Heroes' Day (Hari Pahlawan) in Indonesia to honor those who fought for independence.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'conclusion':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center">Kesimpulan</h2>
            <div className="p-8 rounded-3xl bg-primary text-white space-y-6 shadow-xl shadow-primary/20">
              <p className="text-xl font-medium leading-relaxed">
                Recount Text adalah jenis teks yang sangat penting untuk dikuasai karena kita sering menggunakannya dalam kehidupan sehari-hari untuk menceritakan pengalaman kita kepada orang lain.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                  <h5 className="font-bold mb-1">Struktur Utama:</h5>
                  <p className="text-white/80">Orientation, Events, Re-orientation.</p>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl backdrop-blur-sm">
                  <h5 className="font-bold mb-1">Ciri Khas:</h5>
                  <p className="text-white/80">Simple Past Tense & Temporal Conjunctions.</p>
                </div>
              </div>
              <div className="pt-4 text-center">
                <button 
                  onClick={() => setActiveSection('quiz')}
                  className="px-8 py-4 bg-white text-primary rounded-2xl font-bold hover:scale-105 transition-transform"
                >
                  Siap untuk Latihan Soal?
                </button>
              </div>
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-slate-900">Latihan Soal HOTS</h2>
              <p className="text-slate-600">Uji pemahamanmu dengan mengerjakan 30 soal berikut.</p>
            </div>

            {/* User Info */}
            <div className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <User size={16} /> Nama Lengkap
                </label>
                <input 
                  type="text" 
                  value={userData.name}
                  onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                  placeholder="Masukkan nama Anda..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                  <School size={16} /> Asal Sekolah
                </label>
                <input 
                  type="text" 
                  value={userData.school}
                  onChange={(e) => setUserData({ ...userData, school: e.target.value })}
                  placeholder="Masukkan nama sekolah..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Questions */}
            <div className="space-y-8">
              {QUESTIONS.map((q, idx) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-6"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex gap-4">
                      <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 pt-1">{q.question}</h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold whitespace-nowrap">
                      {q.maxPoints} Poin
                    </span>
                  </div>

                  {q.type === 'mc' && (
                    <div className="grid gap-3 pl-14">
                      {q.options?.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                          className={`w-full text-left px-6 py-4 rounded-2xl border transition-all ${
                            answers[q.id] === opt 
                              ? 'bg-primary/5 border-primary text-primary font-bold' 
                              : 'border-slate-100 hover:border-slate-300 text-slate-600'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {q.type === 'mcc' && (
                    <div className="space-y-3 pl-14">
                      <p className="text-sm text-slate-400 italic mb-2">Pilih 3 jawaban yang benar.</p>
                      {q.options?.map((opt) => {
                        const currentAns = answers[q.id] || [];
                        const isSelected = currentAns.includes(opt);
                        return (
                          <button
                            key={opt}
                            onClick={() => {
                              if (isSelected) {
                                setAnswers({ ...answers, [q.id]: currentAns.filter((a: string) => a !== opt) });
                              } else {
                                if (currentAns.length < 3) {
                                  setAnswers({ ...answers, [q.id]: [...currentAns, opt] });
                                }
                              }
                            }}
                            className={`w-full text-left px-6 py-4 rounded-2xl border transition-all flex items-center justify-between ${
                              isSelected 
                                ? 'bg-secondary/5 border-secondary text-secondary font-bold' 
                                : 'border-slate-100 hover:border-slate-300 text-slate-600'
                            }`}
                          >
                            {opt}
                            {isSelected && <Check size={18} />}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {q.type === 'sa' && (
                    <div className="pl-14">
                      <input 
                        type="text"
                        value={answers[q.id] || ''}
                        onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                        placeholder="Ketik jawaban singkat..."
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none"
                      />
                    </div>
                  )}

                  {q.type === 'essay' && (
                    <div className="pl-14">
                      <textarea 
                        rows={4}
                        value={answers[q.id] || ''}
                        onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                        placeholder="Tuliskan jawaban uraian Anda di sini..."
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-primary outline-none resize-none"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <button
                onClick={handleSubmitQuiz}
                disabled={isSending}
                className="px-12 py-5 bg-primary text-white rounded-2xl font-black text-xl shadow-2xl shadow-primary/40 hover:scale-105 transition-transform flex items-center gap-3 disabled:opacity-50"
              >
                {isSending ? 'Mengirim...' : 'Kirim Jawaban'} <Send size={24} />
              </button>
            </div>
          </div>
        );

      case 'discussion':
        return (
          <div className="max-w-4xl mx-auto space-y-12 pb-20">
            {/* Result Header */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-12 rounded-3xl gradient-bg text-white text-center space-y-6 shadow-2xl"
            >
              <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={48} />
              </div>
              <h2 className="text-3xl font-bold">Hasil Latihan Soal</h2>
              <div className="space-y-1">
                <p className="text-6xl font-black">{finalScore}</p>
                <p className="text-white/70 font-bold tracking-widest uppercase">Nilai Akhir</p>
              </div>
              <div className="pt-4 flex flex-wrap justify-center gap-4">
                <div className="px-6 py-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                  <p className="text-xs text-white/60 uppercase font-bold">Nama</p>
                  <p className="font-bold">{userData.name}</p>
                </div>
                <div className="px-6 py-3 bg-white/10 rounded-2xl backdrop-blur-sm">
                  <p className="text-xs text-white/60 uppercase font-bold">Sekolah</p>
                  <p className="font-bold">{userData.school}</p>
                </div>
              </div>
              
              {sendResult === 'success' && (
                <div className="flex items-center justify-center gap-2 text-green-300 font-bold bg-green-500/20 py-2 rounded-xl">
                  <CheckCircle size={18} /> Data berhasil dikirim ke Spreadsheet!
                </div>
              )}
              {sendResult === 'error' && (
                <div className="flex items-center justify-center gap-2 text-red-300 font-bold bg-red-500/20 py-2 rounded-xl">
                  <AlertCircle size={18} /> Gagal mengirim data. Cek koneksi Anda.
                </div>
              )}
            </motion.div>

            {/* Discussion List */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-900 text-center">Pembahasan Soal</h3>
              {QUESTIONS.map((q, idx) => {
                const isCorrect = q.type === 'mc' ? answers[q.id] === q.correctAnswer : true; // Simplified for display
                return (
                  <div key={q.id} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
                    <div className="flex gap-4">
                      <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-sm">
                        {idx + 1}
                      </span>
                      <h4 className="font-bold text-slate-800 pt-1">{q.question}</h4>
                    </div>
                    <div className="pl-12 space-y-3">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-sm font-bold text-slate-400 uppercase mb-1">Jawaban Anda:</p>
                        <p className="text-slate-700 font-medium">
                          {Array.isArray(answers[q.id]) ? answers[q.id].join(', ') : (answers[q.id] || 'Tidak dijawab')}
                        </p>
                      </div>
                      <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                        <p className="text-sm font-bold text-green-600 uppercase mb-1">Kunci Jawaban & Pembahasan:</p>
                        <p className="text-green-800 font-bold mb-2">
                          {Array.isArray(q.correctAnswer) ? q.correctAnswer.join(', ') : q.correctAnswer}
                        </p>
                        <p className="text-green-700 text-sm italic">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <button 
                onClick={() => {
                  setIsSubmitted(false);
                  setAnswers({});
                  setActiveSection('home');
                }}
                className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors"
              >
                Kembali ke Beranda
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-xl">
                <BookOpen size={24} />
              </div>
              <div>
                <h4 className="font-black text-xl tracking-tight">E-PORTAL</h4>
                <p className="text-slate-400 text-sm">Bahasa Inggris • Recount Text</p>
              </div>
            </div>
            
            <div className="text-center md:text-right space-y-2">
              <p className="font-bold text-slate-300">E-Portal Bahasa Inggris – Recount Text</p>
              <p className="text-slate-500 text-sm">Tahun Ajaran 2025–2026</p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-600 text-xs">
            &copy; 2026 E-PORTAL Multimedia Interaktif. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
