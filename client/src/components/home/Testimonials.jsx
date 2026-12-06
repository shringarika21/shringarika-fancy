import React from 'react';
import { motion } from 'framer-motion';
import { Star, MapPin, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Supela, Bhilai',
    rating: 5,
    text: 'Absolutely love shopping at Shringarika Fancy! The staff helped me find the perfect foundation shade for my skin tone. The product range is amazing and everything is authentic. My go-to place for all beauty needs!',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 2,
    name: 'Anjali Verma',
    location: 'Sector 6, Bhilai',
    rating: 5,
    text: 'Bought my bridal jewellery set from here and it was stunning! The quality is exceptional and the prices are very reasonable compared to other stores. The team was so patient and helped me choose the perfect pieces for my wedding.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 3,
    name: 'Ritu Singh',
    location: 'Nehru Nagar, Bhilai',
    rating: 5,
    text: 'Their skincare collection is fantastic! I\'ve been using the Vitamin C serum and hyaluronic acid moisturizer for 3 months now and my skin has never looked better. The staff genuinely cares about helping you find the right products.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 4,
    name: 'Kavya Patel',
    location: 'Civic Centre, Bhilai',
    rating: 4,
    text: 'Great variety of makeup products! Found my favorite lipstick shades that were out of stock everywhere else. The store is beautifully organized and the online ordering with WhatsApp is super convenient for quick reorders.',
    avatar: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 5,
    name: 'Meera Joshi',
    location: 'Risali, Bhilai',
    rating: 5,
    text: 'The hair care products here are genuine and reasonably priced. I bought the keratin shampoo set and argan oil serum - both work wonders. Free delivery within Bhilai is a huge plus. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
  {
    id: 6,
    name: 'Sneha Reddy',
    location: 'Maroda, Bhilai',
    rating: 5,
    text: 'Visited for the first time last week and was impressed by the collection. The beauty accessories section has professional quality brushes and tools at great prices. Will definitely be a regular customer now!',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop&crop=face',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24 bg-white" aria-labelledby="testimonials-title">
      <div className="container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 id="testimonials-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-muted leading-relaxed">
            Real experiences from beauty lovers in Bhilai and surrounding areas.
            <br />
            <span className="badge-gold inline-block mt-3">Sample testimonials — real reviews coming soon!</span>
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 lg:p-8 rounded-2xl bg-background border border-primary/50 hover:border-secondary/30 hover:shadow-medium transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                <Quote className="w-5 h-5 text-accent group-hover:text-white transition-colors" aria-hidden="true" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < testimonial.rating ? 'fill-current text-gold' : 'text-primary'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-muted leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.avatar}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/30"
                  loading="lazy"
                />
                <div>
                  <p className="font-medium text-text">{testimonial.name}</p>
                  <p className="text-sm text-muted flex items-center space-x-1">
                    <MapPin className="w-3 h-3" aria-hidden="true" />
                    <span>{testimonial.location}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
