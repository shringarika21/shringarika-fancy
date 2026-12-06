import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Sparkles, Award, MapPin, Truck, RotateCcw, Shield, Users, Star } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Authenticity First',
    description: 'We source every product directly from authorized distributors and brands. No counterfeits, no compromises — only genuine cosmetics you can trust.',
  },
  {
    icon: Sparkles,
    title: 'Expert Curation',
    description: 'Our beauty experts handpick each product based on quality, ingredients, and suitability for Indian skin tones and climate conditions.',
  },
  {
    icon: Award,
    title: 'Local Trust Since 2016',
    description: 'Proudly serving the Bhilai community for over 8 years. We know our customers by name and their beauty preferences by heart.',
  },
  {
    icon: MapPin,
    title: 'Personal Experience',
    description: 'Visit our store at Dakshin Gangotri, Supela for personalized consultations, product trials, and expert recommendations tailored to you.',
  },
];

const milestones = [
  { year: '2016', title: 'Founded', description: 'Started as a small beauty boutique in Supela, Bhilai with a vision for authentic cosmetics.' },
  { year: '2018', title: 'Expanded Range', description: 'Added premium skincare, hair care, and professional beauty accessories to our collection.' },
  { year: '2020', title: 'Jewellery & Fancy', description: 'Launched exclusive jewellery and fancy items collection for weddings and celebrations.' },
  { year: '2022', title: 'Online Presence', description: 'Expanded to digital platform with WhatsApp ordering and local delivery across Bhilai.' },
  { year: '2024', title: 'Premium Website', description: 'Launched full e-commerce website with comprehensive product catalog and seamless shopping.' },
];

const team = [
  { name: 'Mrs. Priya Sharma', role: 'Founder & Beauty Expert', experience: '15+ years in cosmetics', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
  { name: 'Ms. Anjali Verma', role: 'Skincare Specialist', experience: '8+ years in dermatology', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face' },
  { name: 'Mrs. Ritu Singh', role: 'Makeup Artist', experience: '10+ years bridal makeup', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden" aria-labelledby="about-hero-title">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-accent/95 via-accent/80 to-secondary/60" />
        </div>

        <div className="container-padding relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl text-center mx-auto"
          >
            <span className="badge bg-white/20 text-white border-white/30 mb-6 inline-block">Our Story</span>
            <h1 id="about-hero-title" className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-tight">
              Your Trusted Beauty Destination in Bhilai
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/90 leading-relaxed">
              Since 2016, Shringarika Fancy has been the go-to destination for premium cosmetics,
              skincare, and fancy items in Bhilai. Discover our journey of beauty, trust, and excellence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="mission-title">
        <div className="container-padding">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc5469b?w=800&h=1000&fit=crop"
                  alt="Shringarika Fancy store interior with beauty products displayed"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
            >
              <span className="badge-gold mb-4 inline-block">Our Philosophy</span>
              <h2 id="mission-title" className="font-serif text-3xl sm:text-4xl font-semibold text-accent mb-6">
                Beauty That&apos;s Authentic, Personal &amp; Accessible
              </h2>
              <div className="space-y-5 text-muted leading-relaxed">
                <p className="text-lg">
                  At <strong className="text-text">Shringarika Fancy</strong>, we believe that beauty is deeply personal.
                  Every individual has unique skin, style, and preferences — and our mission is to help you
                  discover products that celebrate your individuality.
                </p>
                <p>
                  Founded in 2016 at <strong className="text-text">Dakshin Gangotri Circus Ground Road, Supela, Bhilai</strong>,
                  our store was born from a simple vision: to bring authentic, high-quality cosmetics and beauty
                  products to our local community without the markup and uncertainty of unauthorized sellers.
                </p>
                <p>
                  Today, we&apos;re proud to offer a curated selection of 500+ premium products across makeup, skincare,
                  hair care, beauty accessories, jewellery & fancy items, and personal care — all sourced directly
                  from authorized distributors and trusted brands.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-primary/50 border border-primary/30">
                  <p className="font-serif text-2xl font-bold text-accent">500+</p>
                  <p className="text-sm text-muted">Premium Products</p>
                </div>
                <div className="p-4 rounded-2xl bg-primary/50 border border-primary/30">
                  <p className="font-serif text-2xl font-bold text-accent">100+</p>
                  <p className="text-sm text-muted">Trusted Brands</p>
                </div>
                <div className="p-4 rounded-2xl bg-primary/50 border border-primary/30">
                  <p className="font-serif text-2xl font-bold text-accent">5K+</p>
                  <p className="text-sm text-muted">Happy Customers</p>
                </div>
                <div className="p-4 rounded-2xl bg-primary/50 border border-primary/30">
                  <p className="font-serif text-2xl font-bold text-accent">8+</p>
                  <p className="text-sm text-muted">Years of Service</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-background" aria-labelledby="values-title">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="values-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
              Our Core Values
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              These principles guide every decision we make and every product we select for you.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.article
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-6 lg:p-8 rounded-2xl bg-white border border-primary/50 hover:border-secondary/30 hover:shadow-medium hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-5 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <value.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-accent mb-3">{value.title}</h3>
                <p className="text-muted leading-relaxed">{value.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 lg:py-24 bg-white" aria-labelledby="journey-title">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="journey-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
              Our Journey
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              From a small boutique to Bhilai&apos;s premier beauty destination — here&apos;s how we grew.
            </p>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-gold via-secondary to-accent" aria-hidden="true" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative pl-20 pb-12 ${index % 2 === 0 ? 'pr-8' : 'ml-auto mr-20 text-right'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 top-1 w-8 h-8 rounded-full bg-white border-4 border-gold flex items-center justify-center z-10 shadow-soft">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>

                {/* Year Badge */}
                <span className="absolute left-20 -top-1 font-serif text-lg font-bold text-accent">{milestone.year}</span>

                {/* Content Card */}
                <div className="bg-background p-6 rounded-2xl border border-primary/50">
                  <h3 className="font-serif text-xl font-semibold text-accent mb-2">{milestone.title}</h3>
                  <p className="text-muted leading-relaxed">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 lg:py-24 bg-background" aria-labelledby="team-title">
        <div className="container-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 id="team-title" className="section-title font-serif text-3xl sm:text-4xl font-semibold text-accent">
              Meet Our Beauty Experts
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Our knowledgeable team is here to help you find your perfect beauty matches.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-accent mb-1">{member.name}</h3>
                <p className="text-secondary text-sm font-medium mb-1">{member.role}</p>
                <p className="text-muted text-sm">{member.experience}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Promise Section */}
      <section className="py-16 lg:py-24 bg-accent text-white relative overflow-hidden" aria-labelledby="promise-title">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent" aria-hidden="true" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" aria-hidden="true" />

        <div className="container-padding relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Sparkles className="w-16 h-16 text-gold mx-auto mb-6" aria-hidden="true" />
            <h2 id="promise-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6">
              Our Promise to You
            </h2>
            <p className="text-white/90 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Every product, every recommendation, every interaction — we&apos;re committed to making your beauty
              journey delightful, authentic, and truly yours.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {[
                { icon: Shield, title: '100% Authentic', desc: 'Guaranteed genuine products' },
                { icon: Truck, title: 'Free Delivery', desc: 'On orders over ₹999' },
                { icon: RotateCcw, title: 'Easy Returns', desc: '7-day hassle-free policy' },
                { icon: Star, title: 'Expert Support', desc: 'Personalized beauty advice' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-center space-x-3 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-white">{item.title}</p>
                    <p className="text-white/70 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-accent font-medium rounded-xl hover:bg-gold hover:text-accent transition-all duration-300 group"
            >
              Start Your Beauty Journey
              <Sparkles className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
