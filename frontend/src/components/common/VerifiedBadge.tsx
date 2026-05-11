import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface VerifiedBadgeProps {
  size?: number;
  className?: string;
}

export const VerifiedBadge = ({ size = 16, className = "" }: VerifiedBadgeProps) => {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center justify-center text-luxury-gold drop-shadow-[0_0_5px_rgba(212,175,55,0.4)] ${className}`}
      title="Tài khoản đã xác minh chính chủ"
    >
      <CheckCircle2 size={size} fill="currentColor" className="text-luxury-black bg-luxury-gold rounded-full border border-luxury-gold" />
    </motion.div>
  );
};
