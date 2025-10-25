// app/components/Contact.jsx
"use client";

import React from "react";
import Container from "../Container";

export default function Contact() {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-gray-900 py-16 md:py-20 lg:py-28"
    >
      <Container>
        <div className="-mx-4 flex flex-wrap">
          {/* Contact Form */}
          <div className="w-full px-4 lg:w-7/12 xl:w-8/12">
            <div className="mb-12 rounded-sm bg-gray-800 px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-8 xl:p-[55px]">
              <h2 className="mb-3 text-2xl font-bold text-black dark:text-white sm:text-3xl lg:text-2xl xl:text-3xl">
                Need Help? Open a Ticket
              </h2>
              <p className="mb-12 text-base font-medium text-body-color">
                Our support team will get back to you ASAP via email.
              </p>
              <form>
                <div className="-mx-4 flex flex-wrap">
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="name"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Enter your name"
                        className="border-stroke w-full rounded-sm border bg-gray-700 px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="email"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        className="border-stroke w-full rounded-sm border   px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent bg-gray-700 dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label
                        htmlFor="message"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="Enter your Message"
                        className="border-stroke w-full resize-none rounded-sm border   px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent bg-gray-700 dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                      ></textarea>
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <button
                      type="submit"
                      className="rounded-sm bg-green-400 px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 dark:shadow-submit-dark"
                    >
                      Submit Ticket
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Subscribe Section */}
          <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <div className="relative z-10 rounded-sm bg-gray-800 p-8 shadow-three dark:bg-gray-dark sm:p-11 lg:p-8 xl:p-11">
              <h3 className="mb-4 text-2xl font-bold leading-tight text-black dark:text-white">
                Subscribe to receive future updates
              </h3>
              <p className="mb-11 border-b border-body-color border-opacity-25 pb-11 text-base leading-relaxed text-body-color dark:border-white dark:border-opacity-25">
                Lorem ipsum dolor sit amet. Sed ullam corper consectetur
                adipiscing. Mae ornare massa quis lectus.
              </p>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="border-stroke mb-4 w-full rounded-sm border bg-gray-700 px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent   dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="border-stroke mb-4 w-full rounded-sm border bg-gray-700 px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent   dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
                />
                <input
                  type="submit"
                  value="Subscribe"
                  className="mb-5 flex w-full cursor-pointer items-center justify-center rounded-sm bg-green-400 px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 dark:shadow-submit-dark"
                />
                <p className="text-center text-base leading-relaxed text-body-color dark:text-body-color-dark">
                  No spam guaranteed, so please don’t send any spam mail.
                </p>
              </div>

              {/* Background SVGs */}
              <span className="absolute left-2 top-7">{/* SVG here */}</span>
              <span className="absolute bottom-24 left-1.5">
                {/* SVG here */}
              </span>
              <span className="absolute right-2 top-[140px]">
                {/* SVG here */}
              </span>
              <span className="absolute right-0 top-0">{/* SVG here */}</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
