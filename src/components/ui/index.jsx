import { motion } from 'motion/react';
export const Button = ({ variant = 'solid', className = '', ...p }) => (
  <motion.button whileTap={{ scale: 0.97 }} className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium disabled:opacity-50 ${variant === 'solid' ? 'bg-[#6f522d] text-white' : variant === 'wa' ? 'bg-[#1f7a4d] text-white' : 'border border-stone-300 bg-white'} ${className}`} {...p} />);
export const Input = (p) => <input className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-4 text-base outline-none focus:border-[#6f522d] focus:ring-2 focus:ring-[#6f522d]/20" {...p} />;
