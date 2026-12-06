import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, ArrowRight, Sparkles } from 'lucide-react';

const storeInfo = {
  name: 'Shringarika Fancy',
  address: 'Dakshin Gangotri Circus Ground Road, Supela, Bhilai, Chhattisgarh – 490023, India',
  phone: '+91 8962881014',
  whatsapp: '918962881014',
  email: 'info@shringarika.com',
  googleMaps: 'https://maps.app.goo.gl/rbbR8oHPeq6LPoZK8',
  workingHours: {
    weekdays: 'Mon - Sat: 10:00 AM - 8:00 PM',
    sunday: 'Sunday: 11:00 AM - 6:00 PM',
  },
};

export default function LocationContact() {
  return (
    <section className="py-16 lg:py-24 bg-background" aria-labelledby="contact-title">
      <div className="container-padding">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="space-y-8">
              <div>
                <span className="badge-gold mb-4 inline-block">Visit Us</span>
                <h2 id="contact-title" className="font-serif text-3xl sm:text-4xl font-semibold text-accent leading-tight">
                  Find Us in Bhilai
                </h2>
                <p className="mt-4 text-muted leading-relaxed">
                  Visit our store for a personalized beauty experience. Our expert consultants are ready to help you
                  discover the perfect products for your unique style and needs.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-primary/50 hover:border-secondary/30 hover:shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Our Location</h3>
                    <address className="not-italic text-muted mt-1 leading-relaxed">{storeInfo.address}</address>
                  </div>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-primary/50 hover:border-secondary/30 hover:shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Call Us</h3>
                    <a href={`tel:${storeInfo.phone}`} className="text-muted mt-1 block hover:text-accent transition-colors">
                      {storeInfo.phone}
                    </a>
                  </div>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-primary/50 hover:border-secondary/30 hover:shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Email Us</h3>
                    <a href={`mailto:${storeInfo.email}`} className="text-muted mt-1 block hover:text-accent transition-colors">
                      {storeInfo.email}
                    </a>
                  </div>
                </motion.article>

                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 }}
                  className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-primary/50 hover:border-secondary/30 hover:shadow-soft transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Working Hours</h3>
                    <p className="text-muted mt-1 whitespace-pre-line">
                      {storeInfo.workingHours.weekdays}
                      <br />{storeInfo.workingHours.sunday}
                    </p>
                  </div>
                </motion.article>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href={`https://wa.me/${storeInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-green-500 text-white hover:bg-green-600 justify-center group flex-1"
                >
                  <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
                  Chat on WhatsApp
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
                <a
                  href={storeInfo.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary justify-center group flex-1"
                >
                  <Navigation className="w-5 h-5 mr-2" aria-hidden="true" />
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map & Store Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Google Maps Embed */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-primary/30">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.0!2d81.35!3d21.20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28b8f8c8c8c8c8c%3A0x8c8c8c8c8c8c8c8c!2sDakshin%20Gangotri%20Circus%20Ground%20Road%2C%20Supela%2C%20Bhilai%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1234567890`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Shringarika Fancy location on Google Maps"
                className="w-full h-full"
              />
            </div>

            {/* Store Image Card Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 lg:-right-8 max-w-xs w-full"
            >
        
            </motion.div>

            {/* Decorative elements */}
            <div className="absolute top-4 left-4 w-16 h-16 bg-gold/20 rounded-full blur-2xl" aria-hidden="true" />
            <div className="absolute bottom-4 right-4 w-16 h-16 bg-accent/10 rounded-full blur-2xl" aria-hidden="true" />
          </motion.div>
        </div>

        {/* Newsletter Signup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 lg:mt-24"
        >
          <NewsletterSignup />
        </motion.div>
      </div>
    </section>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState('idle');
  const [message, setMessage] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStatus('success');
      setMessage('Thank you for subscribing! You\'ll receive our latest offers soon.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="relative rounded-3xl bg-gradient-to-r from-accent via-secondary to-rose-500 p-8 lg:p-12 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/30 via-transparent to-transparent" aria-hidden="true" />
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true" />
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true" />

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <Sparkles className="w-12 h-12 text-gold mx-auto mb-4" aria-hidden="true" />
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-3">
          Stay Beautiful, Stay Updated
        </h3>
        <p className="text-white/90 mb-6 leading-relaxed">
          Subscribe to our newsletter for exclusive offers, new arrival alerts, beauty tips,
          and special discounts — delivered straight to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-5 py-4 rounded-xl bg-white/15 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/30 transition-all"
            aria-label="Email address"
            required
            disabled={status === 'loading'}
          />
          <button
            type="submit"
            disabled={status === 'loading' || !email}
            className="btn bg-white text-accent hover:bg-gold hover:text-accent whitespace-nowrap px-6 py-4 flex-shrink-0 transition-all"
          >
            {status === 'loading' ? (
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
            ) : (
              'Subscribe'
            )}
          </button>
        </form>

        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 text-sm ${status === 'success' ? 'text-green-100' : 'text-red-100'}`}
          >
            {message}
          </motion.p>
        )}

        <p className="mt-4 text-white/60 text-xs">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
