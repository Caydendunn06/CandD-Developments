'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Code, Users, Zap, Shield, ArrowRight, Menu, X } from 'lucide-react';
import QuoteForm from '@/components/QuoteForm';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToQuoteForm = () => {
    const element = document.getElementById('quote-form');
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-black">
      <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray/20">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Code className="w-8 h-8 text-blue" />
              <span className="text-2xl font-bold text-white">C&D Developments</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#about" className="text-white/70 hover:text-white transition-colors">About</a>
              <a href="#services" className="text-white/70 hover:text-white transition-colors">Services</a>
              <a href="#process" className="text-white/70 hover:text-white transition-colors">Process</a>
              <a href="#quote-form" className="text-white/70 hover:text-white transition-colors">Get Quote</a>
              <Link href="/admin" className="text-white/50 hover:text-white/70 text-sm transition-colors">Admin</Link>
            </div>
            <button
              onClick={scrollToQuoteForm}
              className="hidden sm:flex btn btn-primary items-center space-x-2"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-gray/20">
            <div className="container mx-auto px-6 py-4 space-y-4">
              <a href="#about" onClick={handleNavClick} className="block text-white/70 hover:text-white transition-colors py-2">About</a>
              <a href="#services" onClick={handleNavClick} className="block text-white/70 hover:text-white transition-colors py-2">Services</a>
              <a href="#process" onClick={handleNavClick} className="block text-white/70 hover:text-white transition-colors py-2">Process</a>
              <a href="#quote-form" onClick={handleNavClick} className="block text-white/70 hover:text-white transition-colors py-2">Get Quote</a>
              <Link href="/admin" onClick={handleNavClick} className="block text-white/50 hover:text-white/70 text-sm transition-colors py-2">Admin</Link>
              <button onClick={scrollToQuoteForm} className="w-full btn btn-primary flex items-center justify-center space-x-2 mt-4">
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      <section className="pt-32 pb-20 bg-black">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Custom Software Development
              <span className="block text-blue mt-2">Built for Your Business</span>
            </h1>
            <p className="text-xl text-white/70 mb-10 leading-relaxed">
              Transform your vision into powerful, scalable software solutions. We partner with businesses to build custom applications that drive growth and efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={scrollToQuoteForm} className="btn btn-primary flex items-center justify-center space-x-2">
                <span>Request a Quote</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href="#about" className="btn btn-outline">Learn More</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-black border-t border-gray/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-6 text-white">About C&D Developments</h2>
            <p className="text-lg text-white/70 text-center mb-12 leading-relaxed">
              We are a professional software development agency specializing in custom solutions for businesses of all sizes. Our experienced team delivers high-quality, maintainable code that solves real business problems.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mt-16">
              <div className="text-center">
                <div className="bg-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Collaborative Approach</h3>
                <p className="text-white/60">
                  We work closely with you throughout the entire development process to ensure your vision becomes reality.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Modern Technology</h3>
                <p className="text-white/60">
                  We use cutting-edge tools and frameworks to build fast, secure, and scalable applications.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-blue/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">Quality & Security</h3>
                <p className="text-white/60">
                  Every project is built with security best practices and thorough testing for reliable performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-black border-t border-gray/20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-6 text-white">Our Services</h2>
          <p className="text-lg text-white/70 text-center mb-16 max-w-3xl mx-auto">
            We offer comprehensive software development services tailored to your unique business needs.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { title: 'Web Applications', desc: 'Custom web applications built with modern frameworks like React, Vue, and Node.js for exceptional user experiences.' },
              { title: 'Mobile Applications', desc: 'Native and cross-platform mobile apps for iOS and Android that deliver seamless performance.' },
              { title: 'API Development', desc: 'Robust RESTful and GraphQL APIs that power your applications and integrate with existing systems.' },
              { title: 'Database Design', desc: 'Scalable database architecture and optimization for reliable data management and performance.' },
              { title: 'Cloud Solutions', desc: 'Cloud infrastructure setup and management using AWS, Azure, and Google Cloud Platform.' },
              { title: 'System Integration', desc: 'Seamless integration of new software with your existing systems and third-party services.' }
            ].map((service, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-xl hover:bg-white/10 transition-colors border border-gray/20">
                <div className="bg-blue w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Code className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-20 bg-black border-t border-gray/20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-6 text-white">Our Development Process</h2>
          <p className="text-lg text-white/70 text-center mb-16 max-w-3xl mx-auto">
            We follow a proven methodology to deliver exceptional results on time and within budget.
          </p>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { num: 1, title: 'Discovery & Planning', desc: 'We start by understanding your business goals, requirements, and constraints. This phase includes detailed analysis and project planning to set clear expectations.' },
              { num: 2, title: 'Design & Architecture', desc: 'Our team creates detailed technical specifications, system architecture, and user interface designs for your review and approval.' },
              { num: 3, title: 'Development & Testing', desc: 'We build your solution using agile methodologies with regular check-ins. Every feature is thoroughly tested to ensure quality and reliability.' },
              { num: 4, title: 'Deployment & Support', desc: 'We handle the complete deployment process and provide ongoing support to ensure your application runs smoothly in production.' }
            ].map((step) => (
              <div key={step.num} className="flex items-start space-x-4">
                <div className="flex-shrink-0 bg-blue text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                  {step.num}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{step.title}</h3>
                  <p className="text-white/60 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="quote-form" className="py-20 bg-black border-t border-gray/20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
              <p className="text-lg text-white/70 leading-relaxed">
                Fill out the form below with details about your project, and our team will review your application and get back to you within 1-2 business days.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 md:p-12">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white/60 py-12 border-t border-gray/20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Code className="w-6 h-6 text-blue" />
              <span className="text-xl font-bold text-white">C&D Developments</span>
            </div>
            <div className="flex space-x-6">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
          <div className="text-center mt-8 text-sm text-white/40">
            © {new Date().getFullYear()} C&D Developments, LLC. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
