"use client";

import Image from "next/image";
import Container from "../Container";

export default function Users() {
  return (
    <section className="dark:bg-bg-color-dark bg-gray-light bg-gray-900 relative z-10 py-16 md:py-20 lg:py-28">
      <Container>
        {/* Section Title */}
        <div className="w-full mx-auto text-center max-w-[570px] mb-[100px]">
          <h2 className="mb-4 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">
            What Our Users Says
          </h2>
          <p className="text-base leading-relaxed text-body-color md:text-lg">
            There are many variations of passages of Lorem Ipsum available but
            the majority have suffered alteration in some form.
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              img: "/assets/users/auth-01.webp",
              name: "Musharof Chy",
              title: "Founder @TailGrids",
            },
            {
              img: "/assets/users/auth-02.webp",
              name: "Devid Weilium",
              title: "Founder @UIdeck",
            },
            {
              img: "/assets/users/auth-03.webp",
              name: "Lethium Frenci",
              title: "Founder @Lineicons",
            },
          ].map((user, index) => (
            <div
              key={index}
              className="w-full rounded-sm bg-gray-800 p-8 shadow-two duration-300 hover:shadow-one dark:bg-dark dark:shadow-three dark:hover:shadow-gray-dark lg:px-5 xl:px-8"
            >
              {/* Stars */}
              <div className="mb-5 flex items-center space-x-1 text-yellow">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="18"
                    height="16"
                    viewBox="0 0 18 16"
                    className="fill-current"
                  >
                    <path d="M9.09815 0.361679L11.1054 6.06601H17.601L12.3459 9.59149L14.3532 15.2958L9.09815 11.7703L3.84309 15.2958L5.85035 9.59149L0.595291 6.06601H7.0909L9.09815 0.361679Z" />
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <p className="mb-8 border-b border-body-color border-opacity-10 pb-8 text-base leading-relaxed text-body-color dark:border-white dark:border-opacity-10 dark:text-white">
                “Our members are so impressed. It's intuitive. It's clean. It's
                distraction free. If you're building a community.”
              </p>

              {/* User Info */}
              <div className="flex items-center">
                <div className="relative mr-4 h-[50px] w-[50px] overflow-hidden rounded-full">
                  <Image
                    src={user.img}
                    alt={user.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-semibold text-dark dark:text-white lg:text-base xl:text-lg">
                    {user.name}
                  </h3>
                  <p className="text-sm text-body-color">{user.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Background SVGs */}
      <div className="absolute right-0 top-5 z-[-1]">
        <svg
          width="238"
          height="531"
          viewBox="0 0 238 531"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.3"
            x="422.819"
            y="-70.8145"
            width="196"
            height="541.607"
            rx="2"
            transform="rotate(51.2997 422.819 -70.8145)"
            fill="url(#paint0_linear)"
          ></rect>
          <rect
            opacity="0.3"
            x="426.568"
            y="144.886"
            width="59.7544"
            height="541.607"
            rx="2"
            transform="rotate(51.2997 426.568 144.886)"
            fill="url(#paint1_linear)"
          ></rect>
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="517.152"
              y1="-251.373"
              x2="517.152"
              y2="459.865"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7"></stop>
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0"></stop>
            </linearGradient>
            <linearGradient
              id="paint1_linear"
              x1="455.327"
              y1="-35.673"
              x2="455.327"
              y2="675.565"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7"></stop>
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0"></stop>
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute bottom-5 left-0 z-[-1]">
        <svg
          width="279"
          height="106"
          viewBox="0 0 279 106"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g opacity="0.5">
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d="M-57 12L50.0728 74.8548C55.5501 79.0219 70.8513 85.7589 88.2373 79.3692C109.97 71.3821 116.861 60.9642 156.615 63.7423C178.778 65.291 195.31 69.2985 205.911 62.3533C216.513 55.408 224.994 47.7682 243.016 49.1572C255.835 50.1453 265.278 50.8936 278 45.3373"
                stroke="url(#paint0_linear_bottom)"
              />
            ))}
          </g>
          <defs>
            <linearGradient
              id="paint0_linear_bottom"
              x1="256.267"
              y1="53.6717"
              x2="-40.8688"
              y2="8.15715"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" stopOpacity="0"></stop>
              <stop offset="1" stopColor="#4A6CF7"></stop>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}
