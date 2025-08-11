'use client';
import Image from "next/image";
import Testimonials from "./testimonials/Testimonials";
import { motion } from "framer-motion";
import React from "react";

export default function Home() {
  return (
    <main className="flex flex-col gap-20">
      {/* section 1 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex items-center justify-center h-screen"
      >
        <div className="flex-col items-center justify-center w-1/3 h-full hidden lg:flex hover:scale-101 transition-transform duration-300">
          <Image
            src="/banners/banner-main.webp"
            alt="Logo"
            draggable={false}
            width={500}
            height={800}
            className="rounded-tl-none rounded-full shadow-lg"
          />
        </div>
        <div className="text-center text-sm text-white bg-cyan-700 w-full lg:w-2/3 h-full flex items-center justify-center flex-col rounded:none lg:rounded-bl-full gap-12 px-12">
          <h1 className="text-7xl font-bold text-center">Learn to invest in 7 days</h1>
          <p className="text-center text-cyan-100">
            Free practical guide for beginners.
            <br />Start your journey to financial freedom today.
          </p>
          <ul className="flex flex-col items-start gap-2 text-lg text-white">
            <li className="flex items-center gap-2">
              <span role="img" aria-label="check">✅</span>
              Simple and proven strategies
            </li>
            <li className="flex items-center gap-2">
              <span role="img" aria-label="check">✅</span>
              Start with little capital
            </li>
            <li className="flex items-center gap-2">
              <span role="img" aria-label="check">✅</span>
              Avoid the most common mistakes
            </li>
          </ul>
          <button
            className="mt-8 px-8 py-4 bg-yellow-400 hover:bg-yellow-200 text-cyan-900 font-bold rounded-full text-xl flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
          >
            <span role="img" aria-label="download">📥</span>
            Download my free guide
          </button>
          <div className="mt-4 text-xs text-cyan-100 text-center flex flex-col gap-1">
            <span>+5,000 people have already downloaded this guide</span>
            <span>No spam. Unsubscribe anytime.</span>
          </div>
        </div>
      </motion.div>

      {/* section 2 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex items-center justify-center h-screen flex-col lg:flex-row gap-10"
      >
        <div className="text-center text-sm text-cyan-700 w-full px-4 lg:w-1/2 h-full flex items-center justify-center py-20 flex-col rounded-bl-full gap-5">
          <h1 className="text-7xl font-bold text-center">Key benefits</h1>
          <ul className="text-left text-lg text-cyan-900 list-decimal list-inside space-y-3">
            <li>You will learn the basics of investing in a simple way.</li>
            <li>You'll discover practical strategies to help you start investing with little money.</li>
            <li>You'll avoid common beginner mistakes and protect your capital.</li>
            <li>You'll have access to resources and tools recommended by experts.</li>
            <li>You will be able to create your own personalized investment plan.</li>
          </ul>
        </div>

        <div className="hidden lg:flex flex-col items-center justify-center w-1/2 h-full hover:scale-101 transition-transform duration-300">
          <Image
            src="/banners/banner-main-2.webp"
            alt="Logo"
            draggable={false}
            width={500}
            height={500}
            className="rounded-tl-none rounded-full shadow-lg"
          />
        </div>
      </motion.div>

      {/* section 3 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex items-center justify-center py-48 relative"
      >
        <div className="text-center z-20 text-sm w-full px-2 lg:w-1/2 h-full flex items-center justify-center flex-col gap-12">
          <h1 className="text-7xl font-bold text-center text-cyan-700">Why choose our guide?</h1>
          <p className="text-center text-cyan-900">
            Our guide has been designed by financial experts with years of experience helping beginners take their first steps in the world of investing.
          </p>
        </div>
      </motion.div>

      {/* section 4 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col h-auto items-center justify-center py-20 my-8 gap-10 bg-cyan-700"
      >
        <h2 className="text-5xl font-bold text-white mb-8">Testimonials</h2>
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full">
          <Testimonials />
        </div>
      </motion.div>

      {/* section 5 */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="flex flex-col items-center h-auto justify-start gap-10"
      >
        <h2 className="text-5xl font-bold text-cyan-700">Interested? Register here</h2>
        <div className="flex flex-col lg:flex-row items-center justify-center w-full">
          <form className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex flex-col gap-4">
              <label className="text-cyan-900 font-semibold text-sm">Full name</label>
              <input
                type="text"
                placeholder="Ej: John Pérez"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
                required
              />

              <label className="text-cyan-900 font-semibold text-sm">Email</label>
              <input
                type="email"
                placeholder="example@mail.com"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
                required
              />

              <label className="text-cyan-900 font-semibold text-sm">Phone number</label>
              <input
                type="tel"
                placeholder="(+57) 300 000 0000"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
              />

              <label className="text-cyan-900 font-semibold text-sm">Company or organization</label>
              <input
                type="text"
                placeholder="Optional"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
              />

              <label className="text-cyan-900 font-semibold text-sm">Affair</label>
              <select
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
                required
              >
                <option value="">Select a topic</option>
                <option value="consultation">General consultation</option>
                <option value="support">Technical support</option>
                <option value="collaboration">Collaboration</option>
                <option value="other">Other</option>
              </select>

              <label className="text-cyan-900 font-semibold text-sm">Message</label>
              <textarea
                placeholder="Write your message..."
                rows={5}
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
                required
              ></textarea>

              <label className="text-cyan-900 font-semibold text-sm">Preferred contact date</label>
              <input
                type="date"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700"
              />

              <label className="text-cyan-900 font-semibold text-sm">Attach file</label>
              <input
                type="file"
                className="px-4 py-2 border border-cyan-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-cyan-700 file:text-white hover:file:bg-cyan-600"
              />

              <button
                type="submit"
                className="px-6 py-3 bg-yellow-400 hover:bg-yellow-200 text-cyan-900 font-bold rounded-full text-xl transition-colors cursor-pointer"
              >
                Send message
              </button>
            </div>

            <div className="flex flex-row gap-2 items-start mt-4 text-cyan-900">
              <input type="checkbox" id="policy" required />
              <label htmlFor="policy" className="text-xs">
                I accept the privacy policy and the use of my data to respond to my inquiry.
              </label>
            </div>

            <div className="flex flex-row gap-2 items-start mt-2 text-cyan-900">
              <input type="checkbox" id="boletin" />
              <label htmlFor="boletin" className="text-xs">
                I wish to receive newsletters with news, promotions, and relevant content.
              </label>
            </div>
          </form>
        </div>
      </motion.div>
    </main>
  );
}
