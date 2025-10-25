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
            <div className="flex flex-wrap items-center justify-center rounded-sm bg-gray-800 px-8 py-8 sm:px-10 md:px-[50px] md:py-[40px] xl:p-[50px] 2xl:px-[70px] 2xl:py-[60px]">
              {/* ১. Formbold */}
              <BrandLogo
                href="https://formbold.com"
                src="assets/brand/formbold-light.svg"
                alt="Formbold"
              />

              {/* ২. UIdeck */}
              <BrandLogo
                href="https://uideck.com"
                src="assets/brand/uideck-light.svg"
                alt="UIdeck"
              />

              {/* ৩. Tailgrids */}
              <BrandLogo
                href="https://tailgrids.com"
                src="assets/brand/tailgrids-light.svg"
                alt="Tailgrids"
              />

              {/* ৪. Lineicons */}
              <BrandLogo
                href="https://lineicons.com"
                src="assets/brand/lineicons-light.svg"
                alt="Lineicons"
              />

              {/* ৫. Tailadmin */}
              <BrandLogo
                href="https://tailadmin.com"
                src="assets/brand/tailadmin-light.svg"
                alt="Tailadmin"
              />

              {/* ৬. PlainAdmin */}
              <BrandLogo
                href="https://plainadmin.com"
                src="assets/brand/plainadmin-light.svg"
                alt="PlainAdmin"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* 🔹 Reusable BrandLogo component */
function BrandLogo({ href, src, alt }) {
  return (
    <div className="flex w-1/2 items-center justify-center px-3 py-[15px] sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6">
      <Link
        href={href}
        target="_blank"
        rel="nofollow noreferrer"
        className="relative h-10 w-full opacity-70 transition hover:opacity-100"
      >
        <Image src={src} alt={alt} fill className="object-contain" />
      </Link>
    </div>
  );
}
