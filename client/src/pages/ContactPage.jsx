import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, MessageSquare, Navigation, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { contactService } from '../services/contactService';
import toast from 'react-hot-toast';

const storeInfo = {
  name: 'Shringarika Fancy',
  address: 'Dakshin Gangotri Circus Ground Road, Supela, Bhilai, Chhattisgarh – 490023, India',
  phone: '+91 8962881014',
  whatsapp: '918962881014',
  email: 'info@shringarika.com',
  googleMaps: 'https://maps.app.goo.gl/rbbR8oHPeq6LPoZK8',
  workingHours: {
    weekdays: 'Monday - Saturday: 10:00 AM - 8:00 PM',
    sunday: 'Sunday: 11:00 AM - 6:00 PM',
  },
};

const subjects = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'product', label: 'Product Question' },
  { value: 'order', label: 'Order Related' },
  { value: 'wholesale', label: 'Wholesale / Bulk Order' },
  { value: 'feedback', label: 'Feedback / Suggestion' },
  { value: 'other', label: 'Other' },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'general',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.subject) newErrors.subject = 'Please select a subject';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await contactService.submitContact(formData);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: 'general', message: '' });
      toast.success('Your message has been sent successfully!');
    } catch (error) {
      setSubmitStatus('error');
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="py-12 lg:py-16 bg-white border-b border-primary/30">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-accent">
              Get in Touch
            </h1>
            <p className="mt-3 text-muted leading-relaxed">
              Have questions? We&apos;d love to hear from you. Visit our store, call us, or send a message below.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="container-padding py-8 lg:py-12">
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
                <span className="badge-gold mb-4 inline-block">Contact Us</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-accent mb-4">
                  We&apos;re Here to Help
                </h2>
                <p className="text-muted leading-relaxed">
                  Whether you need product recommendations, have questions about an order,
                  or want to inquire about wholesale pricing — our team is ready to assist you.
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
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Visit Our Store</h3>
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
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Call Us</h3>
                    <a href={`tel:${storeInfo.phone}`} className="text-muted mt-1 block hover:text-accent transition-colors">{storeInfo.phone}</a>
                    <p className="text-xs text-muted mt-1">Available during store hours</p>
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
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Email Us</h3>
                    <a href={`mailto:${storeInfo.email}`} className="text-muted mt-1 block hover:text-accent transition-colors">{storeInfo.email}</a>
                    <p className="text-xs text-muted mt-1">We respond within 24 hours</p>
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
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium text-text">Store Hours</h3>
                    <p className="text-muted mt-1 whitespace-pre-line">
                      {storeInfo.workingHours.weekdays}
                      <br />{storeInfo.workingHours.sunday}
                    </p>
                  </div>
                </motion.article>
              </div>

              {/* Quick Actions */}
              <div className="pt-4 border-t border-primary/30 space-y-3">
                <a
                  href={`https://wa.me/${storeInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-3 w-full btn bg-green-500 text-white hover:bg-green-600 group"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                  <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={storeInfo.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-3 w-full btn-secondary group"
                >
                  <Navigation className="w-5 h-5" />
                  <span>Get Directions</span>
                  <Navigation className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white rounded-2xl border border-primary/30 p-6 lg:p-8 shadow-soft">
              <h2 className="font-serif text-2xl font-semibold text-accent mb-6">Send Us a Message</h2>

              {/* Success/Error Message */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center space-x-3"
                    role="alert"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-green-800">Message Sent Successfully!</p>
                      <p className="text-sm text-green-700">We&apos;ll get back to you within 24 hours.</p>
                    </div>
                  </motion.div>
                )}
                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center space-x-3"
                    role="alert"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-red-800">Failed to Send Message</p>
                      <p className="text-sm text-red-700">Please try again or contact us directly via phone/WhatsApp.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="label">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`input ${errors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                      placeholder="Your name"
                      required
                      disabled={isSubmitting}
                    />
                    {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="label">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`input ${errors.email ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                      placeholder="you@example.com"
                      required
                      disabled={isSubmitting}
                    />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="label">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`input ${errors.phone ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                      placeholder="+91 98765 43210"
                      required
                      disabled={isSubmitting}
                    />
                    {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="subject" className="label">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`input ${errors.subject ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                      required
                      disabled={isSubmitting}
                    >
                      {subjects.map((s) => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                    {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`input resize-y min-h-[120px] ${errors.message ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : ''}`}
                    placeholder="Tell us how we can help you..."
                    required
                    disabled={isSubmitting}
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                  <p className="mt-1 text-xs text-muted text-right">{formData.message.length}/1000 characters</p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary py-4 text-lg group justify-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-muted">
                By submitting this form, you agree to our <a href="/privacy" className="underline hover:text-accent">Privacy Policy</a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16"
        >
          <h2 className="section-title font-serif text-3xl font-semibold text-accent mb-8 text-center">Find Us on Map</h2>
          <div className="relative aspect-[2/1] rounded-2xl overflow-hidden bg-primary/30">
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
        </motion.section>
      </main>
    </div>
  );
}
