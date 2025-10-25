"use client";

import Image from "next/image";
import Container from "../Container";
import Link from "next/link";

export default function Brand() {
  return (
    <section className="pt-16 bg-gray-900">
      <Container>
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="flex flex-wrap items-center justify-center rounded-sm bg-gray-100 px-8 py-8 dark:bg-gray-800 sm:px-10 md:px-[50px] md:py-[40px] xl:p-[50px] 2xl:px-[70px] 2xl:py-[60px]">
              {/* ১. Formbold */}
              <BrandLogo
                href="https://formbold.com"
                light="assets/brand/formbold-light.svg"
                dark="assets/brand/formbold.svg"
                alt="Formbold"
              />

              {/* ২. UIdeck */}
              <BrandLogo
                href="https://uideck.com"
                light="assets/brand/uideck-light.svg"
                dark="assets/brand/uideck.svg"
                alt="UIdeck"
              />

              {/* ৩. Tailgrids */}
              <BrandLogo
                href="https://tailgrids.com"
                light="assets/brand/tailgrids-light.svg"
                dark="assets/brand/tailgrids.svg"
                alt="Tailgrids"
              />

              {/* ৪. Lineicons */}
              <BrandLogo
                href="https://lineicons.com"
                light="assets/brand/lineicons-light.svg"
                dark="assets/brand/lineicons.svg"
                alt="Lineicons"
              />

              {/* ৫. Tailadmin */}
              <BrandLogo
                href="https://tailadmin.com"
                light="assets/brand/tailadmin-light.svg"
                dark="assets/brand/tailadmin.svg"
                alt="Tailadmin"
              />

              {/* ৬. PlainAdmin */}
              <BrandLogo
                href="https://plainadmin.com"
                light="assets/brand/plainadmin-light.svg"
                dark="assets/brand/plainadmin.svg"
                alt="PlainAdmin"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* 🔹 ছোট একটা reusable BrandLogo component */
function BrandLogo({ href, light, dark, alt }) {
  return (
    <div className="flex w-1/2 items-center justify-center px-3 py-[15px] sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6">
      <Link
        href={href}
        target="_blank"
        rel="nofollow noreferrer"
        className="relative h-10 w-full opacity-70 transition hover:opacity-100 dark:opacity-60 dark:hover:opacity-100"
      >
        {/* Dark mode image */}
        <Image
          src={light}
          alt={alt}
          fill
          className="hidden dark:block object-contain"
        />
        {/* Light mode image */}
        <Image
          src={dark}
          alt={alt}
          fill
          className="block dark:hidden object-contain"
        />
      </Link>
    </div>
  );
}
