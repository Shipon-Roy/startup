"use client";

import Image from "next/image";
import React from "react";
import Container from "../Container";

export default function About() {
  return (
    <section id="about" className="pt-16 md:pt-20 lg:pt-28 bg-gray-900">
      <Container>
        <div className="border-b border-body-color/[.15] pb-16 dark:border-white/[.15] md:pb-20 lg:pb-28">
          <div className="-mx-4 flex flex-wrap items-center">
            {/* ---------- Text Section ---------- */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="w-full max-w-[570px] mb-11">
                <h2 className="mb-4 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">
                  Crafted for Startup, SaaS and Business Sites.
                </h2>
                <p className="text-base leading-relaxed text-body-color md:text-lg">
                  The main ‘thrust’ is to focus on educating attendees on how to
                  best protect highly vulnerable business applications with
                  interactive panel discussions and roundtables.
                </p>
              </div>

              <div className="mb-12 max-w-[570px] lg:mb-0">
                <div className="flex flex-wrap -mx-3">
                  {/* Left column */}
                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <AboutItem text="Premium quality" />
                    <AboutItem text="Tailwind CSS" />
                    <AboutItem text="Use for lifetime" />
                  </div>

                  {/* Right column */}
                  <div className="w-full px-3 sm:w-1/2 lg:w-full xl:w-1/2">
                    <AboutItem text="Next.js" />
                    <AboutItem text="Rich documentation" />
                    <AboutItem text="Developer friendly" />
                  </div>
                </div>
              </div>
            </div>

            {/* ---------- Image Section ---------- */}
            <div className="w-full px-4 lg:w-1/2">
              <div className="relative mx-auto aspect-[25/24] max-w-[500px] lg:mr-0">
                {/* Light Mode Image */}
                <Image
                  src="assets/about-image.svg"
                  alt="about-image"
                  fill
                  className="mx-auto max-w-full drop-shadow-three dark:hidden lg:mr-0 object-contain"
                />
                {/* Dark Mode Image */}
                <Image
                  src="assets/about-image-dark.svg"
                  alt="about-image-dark"
                  fill
                  className="mx-auto hidden max-w-full drop-shadow-three dark:block lg:mr-0 object-contain"
                />
              </div>
            </div>
          </div>
        </div>
        <hr />
        <section className="py-16 md:py-20 lg:py-28">
          <div className="container">
            <div className="-mx-4 flex flex-wrap items-center">
              {/* Left Image */}
              <div className="w-full px-4 lg:w-1/2">
                <div
                  className="relative mx-auto mb-12 aspect-[25/24] max-w-[500px] text-center lg:m-0"
                  data-wow-delay=".15s"
                >
                  {/* Light Mode Image */}
                  <Image
                    src="assets/about-image-2.svg"
                    alt="About image"
                    fill
                    className="drop-shadow-three dark:hidden dark:drop-shadow-none"
                  />
                  {/* Dark Mode Image */}
                  <Image
                    src="assets/about-image-2-dark.svg"
                    alt="About image dark"
                    fill
                    className="hidden drop-shadow-three dark:block dark:drop-shadow-none"
                  />
                </div>
              </div>

              {/* Right Content */}
              <div className="w-full px-4 lg:w-1/2">
                <div className="max-w-[470px]">
                  {/* 1 */}
                  <div className="mb-9">
                    <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                      Bug free code
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>
                  </div>

                  {/* 2 */}
                  <div className="mb-9">
                    <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                      Premier support
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt.
                    </p>
                  </div>

                  {/* 3 */}
                  <div className="mb-1">
                    <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                      Next.js
                    </h3>
                    <p className="text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed">
                      Lorem ipsum dolor sit amet, sed do eiusmod tempor
                      incididunt consectetur adipiscing elit setim.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </section>
  );
}

/* 🔹 Small Reusable Component for List Items */
function AboutItem({ text }) {
  return (
    <p className="mb-5 flex items-center text-lg font-medium text-body-color">
      <span className="mr-4 flex h-[30px] w-[30px] items-center justify-center rounded-md bg-primary bg-opacity-10 text-primary">
        <svg
          width="16"
          height="13"
          viewBox="0 0 16 13"
          className="fill-current text-sky-400"
        >
          <path d="M5.8535 12.6631C5.65824 12.8584 5.34166 12.8584 5.1464 12.6631L0.678505 8.1952C0.483242 7.99994 0.483242 7.68336 0.678505 7.4881L2.32921 5.83739C2.52467 5.64193 2.84166 5.64216 3.03684 5.83791L5.14622 7.95354C5.34147 8.14936 5.65859 8.14952 5.85403 7.95388L13.3797 0.420561C13.575 0.22513 13.8917 0.225051 14.087 0.420383L15.7381 2.07143C15.9333 2.26669 15.9333 2.58327 15.7381 2.77854L5.8535 12.6631Z" />
        </svg>
      </span>
      {text}
    </p>
  );
}
