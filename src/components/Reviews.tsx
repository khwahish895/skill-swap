import React from 'react';
import { motion } from 'motion/react';
import { Star, MessageSquare, ThumbsUp, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    user: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/100',
    rating: 5,
    comment: 'Amazing experience! Alex is a master of design. The swap was incredibly productive.',
    skill: 'UI/UX Design',
    date: '2 days ago'
  },
  {
    id: 2,
    user: 'Marcus Thorne',
    avatar: 'https://picsum.photos/seed/marcus/100',
    rating: 4.8,
    comment: 'Great photography tips. Really helped me level up my portfolio shots.',
    skill: 'Photography',
    date: '1 week ago'
  },
  {
    id: 3,
    user: 'Elena Vance',
    avatar: 'https://picsum.photos/seed/elena/100',
    rating: 5,
    comment: 'The marketing strategy we developed together is already showing results. Highly recommend!',
    skill: 'Marketing',
    date: '2 weeks ago'
  }
];

export function Reviews() {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-4">Reputation System</h1>
        <p className="text-white/60 max-w-2xl mx-auto">
          Trust is the currency of SkillSwap. See what the community says about our experts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {REVIEWS.map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-8 neon-border relative group"
          >
            <Quote className="absolute top-6 right-8 w-12 h-12 text-white/5 group-hover:text-neon-blue/10 transition-colors" />
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                <img src={review.avatar} alt={review.user} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="font-bold">{review.user}</h3>
                <div className="flex items-center gap-1 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(review.rating) ? 'fill-current' : 'opacity-30'}`} />
                  ))}
                  <span className="text-xs text-white/60 ml-1">{review.rating}</span>
                </div>
              </div>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-6 italic">
              "{review.comment}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-white/5">
              <div className="px-3 py-1 rounded-full bg-white/5 text-[10px] uppercase tracking-widest text-white/40">
                {review.skill}
              </div>
              <span className="text-[10px] text-white/20 uppercase tracking-widest">{review.date}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 glass-card p-12 neon-border text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-blue/10 text-neon-blue mb-6">
          <ThumbsUp className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold font-display mb-4">98% Success Rate</h2>
        <p className="text-white/60 max-w-xl mx-auto mb-8">
          Our community thrives on mutual respect and high-quality knowledge sharing. Join thousands of satisfied swappers today.
        </p>
        <button className="px-8 py-4 bg-neon-blue text-black font-bold rounded-full hover:scale-105 transition-transform">
          View All Reviews
        </button>
      </div>
    </div>
  );
}
