"use client";

import React, { useState } from "react";
import Container from "../Container";

export default function Pricing() {
  const [billing, setBilling] = useState("monthly"); // state to track toggle

  const plans = [
    { title: "Lite", monthly: 40, yearly: 400 },
    { title: "Basic", monthly: 399, yearly: 3990 },
    { title: "Plus", monthly: 589, yearly: 5890 },
  ];

  const toggleBilling = () => {
    setBilling(billing === "monthly" ? "yearly" : "monthly");
  };

  return (
    <section
      id="pricing"
      className="relative bg-gray-900 z-10 py-16 md:py-20 lg:py-28"
    >
      <Container>
        {/* Header */}
        <div
          className="w-full mx-auto text-center"
          style={{ maxWidth: "665px", marginBottom: "100px" }}
        >
          <h2 className="mb-4 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">
            Simple and Affordable Pricing
          </h2>
          <p className="text-base !leading-relaxed text-body-color md:text-lg">
            There are many variations of passages of Lorem Ipsum available but
            the majority have suffered alteration in some form.
          </p>
        </div>

        {/* Toggle */}
        <div className="w-full mb-8 flex justify-center md:mb-12 lg:mb-16 items-center">
          <span
            className={`mr-4 cursor-pointer text-base font-semibold ${
              billing === "monthly" ? "text-primary" : "text-body-color"
            }`}
            onClick={() => setBilling("monthly")}
          >
            Monthly
          </span>

          <div
            className="relative h-5 w-14 cursor-pointer rounded-full bg-[#1D2144] shadow-inner"
            onClick={toggleBilling}
          >
            <div
              className={`absolute top-[-4px] h-7 w-7 flex items-center justify-center rounded-full bg-primary transition-all ${
                billing === "monthly" ? "left-0" : "right-0"
              }`}
            >
              <span className="h-4 w-4 rounded-full bg-white"></span>
            </div>
          </div>

          <span
            className={`ml-4 cursor-pointer text-base font-semibold ${
              billing === "yearly" ? "text-primary" : "text-body-color"
            }`}
            onClick={() => setBilling("yearly")}
          >
            Yearly
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div key={idx} className="w-full">
              <div className="relative z-10 rounded-sm bg-gray-800 px-8 py-10 shadow-three hover:shadow-one dark:bg-gray-dark dark:shadow-two dark:hover:shadow-gray-dark">
                <div className="flex items-center justify-between">
                  <h3 className="price mb-2 text-[32px] font-bold text-black dark:text-white">
                    ${billing === "monthly" ? plan.monthly : plan.yearly}
                    <span className="time text-lg font-medium text-body-color">
                      /{billing === "monthly" ? "mo" : "yr"}
                    </span>
                  </h3>
                  <h4 className="mb-2 text-xl font-bold text-dark dark:text-white">
                    {plan.title}
                  </h4>
                </div>
                <p className="mb-7 text-base text-body-color">
                  Lorem ipsum dolor sit amet adiscing elit Mauris egestas enim.
                </p>

                <div className="mb-8 border-b border-body-color border-opacity-10 pb-8 dark:border-white dark:border-opacity-10">
                  <button className="flex w-full items-center justify-center rounded-sm bg-primary p-3 text-base font-semibold text-white transition duration-300 ease-in-out hover:bg-opacity-80 hover:shadow-signUp">
                    Start Free Trial
                  </button>
                </div>

                {/* Features */}
                <div>
                  {[
                    "All UI Components",
                    "Use with Unlimited Projects",
                    "Commercial Use",
                    "Email Support",
                    "Lifetime Access",
                    "Free Lifetime Updates",
                  ].map((feature, i) => (
                    <div key={i} className="mb-3 flex items-center">
                      <span className="mr-3 flex h-[18px] w-full max-w-[18px] items-center justify-center rounded-full bg-primary bg-opacity-10 text-primary">
                        <svg
                          width={i < 4 ? 8 : 7}
                          height={i < 4 ? 6 : 7}
                          viewBox="0 0 8 6"
                          className="fill-current"
                        >
                          <path d="M2.90567 6.00024C2.68031 6.00024 2.48715 5.92812 2.294 5.74764L0.169254 3.43784C-0.0560926 3.18523 -0.0560926 2.78827 0.169254 2.53566C0.39461 2.28298 0.74873 2.28298 0.974086 2.53566L2.90567 4.66497L7.02642 0.189715C7.25175 -0.062913 7.60585 -0.062913 7.83118 0.189715C8.0566 0.442354 8.0566 0.839355 7.83118 1.09198L3.54957 5.78375C3.32415 5.92812 3.09882 6.00024 2.90567 6.00024Z"></path>
                        </svg>
                      </span>
                      <p className="m-0 text-base font-medium text-body-color">
                        {feature}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
