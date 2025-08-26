import Image from "next/image";
import React from "react";

const COMPANY_DATA = {
  name: "TERRAASSET SOLUTIONS LIMITED",
  address: "260F Dolapo Asemota Estate, Ikota, Lagos",
  email: "terraassets@gmail.com",
  phone: "09017726182",
  image: "/logo.jpeg",
};

// Reusable Footer Component
const Footer = () => (
  <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
    <div className="container mx-auto px-4">
      <p className="mb-2">
        &copy; {new Date().getFullYear()} {COMPANY_DATA.name}. All rights
        reserved.
      </p>
      <p>
        {COMPANY_DATA.address} | {COMPANY_DATA.email} | {COMPANY_DATA.phone}
      </p>
    </div>
  </footer>
);

// The main page component for Next.js.
const Home = () => (
  <div className="bg-gray-100 min-h-screen font-sans text-gray-800">
    {/* Header */}
    <header className="bg-white shadow-sm p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Image
            src={COMPANY_DATA.image}
            alt={COMPANY_DATA.name}
            width={50}
            height={50}
            className="rounded-full"
          />
          <span className="text-xl font-bold text-gray-900">
            {COMPANY_DATA.name}
          </span>
        </div>
        <nav className="space-x-4 hidden md:flex">
          <a href="#" className="hover:text-yellow-600 transition-colors">
            Home
          </a>
          <a href="#" className="hover:text-yellow-600 transition-colors">
            About
          </a>
          <a href="#" className="hover:text-yellow-600 transition-colors">
            Services
          </a>
          <a href="#" className="hover:text-yellow-600 transition-colors">
            Contact
          </a>
        </nav>
      </div>
    </header>

    {/* Hero Section */}
    <section className="bg-white py-20 md:py-32">
      <div className="container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-4">
          Innovating Solutions for a Modern World
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          We provide cutting-edge solutions to help your business thrive and
          grow in a competitive landscape.
        </p>
        <button className="bg-yellow-600 text-white font-bold py-3 px-8 rounded-full hover:bg-yellow-700 transition-colors shadow-lg">
          Learn More
        </button>
      </div>
    </section>

    {/* About Section */}
    <section className="container mx-auto py-16 px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About Us</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Terraasset Solutions is a forward-thinking company dedicated to
            providing high-quality services. We believe in building strong
            relationships with our clients to achieve shared success.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our mission is to empower businesses with the financial and
            strategic tools they need to navigate the market with confidence. We
            are committed to excellence, integrity, and innovation in every
            project we undertake.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="https://placehold.co/600x400/E5E7EB/4B5563?text=About+Us"
            alt="Team collaborating"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
        </div>
      </div>
    </section>

    {/* Services Section */}
    <section className="bg-gray-200 py-16">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Financial Advisory",
              icon: "💰",
              desc: "Expert guidance on financial planning and investment strategies.",
            },
            {
              title: "Asset Management",
              icon: "📈",
              desc: "Professional management of your assets to maximize returns and minimize risk.",
            },
            {
              title: "Market Research",
              icon: "🔍",
              desc: "In-depth market analysis to inform your business decisions and strategy.",
            },
            {
              title: "Business Consulting",
              icon: "🤝",
              desc: "Strategic consulting to optimize operations and drive sustainable growth.",
            },
          ].map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-lg transition-transform transform hover:-translate-y-2"
            >
              <span className="text-4xl mb-4 block">{service.icon}</span>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="container mx-auto py-16 px-4">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
        What Our Clients Say
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {[
          {
            text: "Terraasset Solutions&apos; financial advisory was instrumental in our recent expansion. Their team is knowledgeable and truly cares about client success.",
            author: "Jane Doe, CEO of TechCorp",
          },
          {
            text: "The market research they provided was incredibly detailed and gave us the competitive edge we needed. Highly recommend their services.",
            author: "John Smith, Founder of Innovate Inc.",
          },
        ].map((testimonial, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <p className="italic text-gray-700 mb-4">
              &quot;{testimonial.text}&quot;
            </p>
            <p className="font-semibold text-right">- {testimonial.author}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Contact Section */}
    <section className="bg-gray-200 py-16">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
        <p className="text-gray-700 mb-8 max-w-xl mx-auto">
          Ready to start your project with us? Contact our team for a free
          consultation.
        </p>
        <form className="max-w-xl mx-auto space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg border border-gray-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg border border-gray-300"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded-lg border border-gray-300"
          ></textarea>
          <button
            type="submit"
            className="bg-yellow-600 text-white font-bold py-3 px-8 rounded-full hover:bg-yellow-700 transition-colors shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>

    <Footer />
  </div>
);

// Export default for Next.js page
export default Home;