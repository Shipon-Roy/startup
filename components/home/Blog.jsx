"use client";

import Image from "next/image";
import Container from "../Container";
import Link from "next/link";

const blogPosts = [
  {
    title: "Best UI components for modern websites",
    category: "creative",
    img: "/assets/blogs/blog-01.webp",
    author: {
      name: "Samuyl Joshi",
      role: "Graphic Designer",
      avatar: "/assets/users/auth-01.webp",
    },
    date: "2025",
    link: "/blog-details",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.",
  },
  {
    title: "9 simple ways to improve your design skills",
    category: "computer",
    img: "/assets/blogs/blog-02.webp",
    author: {
      name: "Musharof Chy",
      role: "Content Writer",
      avatar: "/assets/users/auth-02.webp",
    },
    date: "2025",
    link: "/blog-details",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.",
  },
  {
    title: "Tips to quickly improve your coding speed.",
    category: "design",
    img: "/assets/blogs/blog-03.webp",
    author: {
      name: "Lethium Deo",
      role: "Graphic Designer",
      avatar: "/assets/users/auth-03.webp",
    },
    date: "2025",
    link: "/blog-details",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras sit amet dictum neque, laoreet dolor.",
  },
];

export default function Blog() {
  return (
    <section
      id="blog"
      className="bg-gray-light dark:bg-bg-color-dark bg-gray-900 py-16 md:py-20 lg:py-28"
    >
      <Container>
        <div
          className="w-full mx-auto text-center"
          style={{ maxWidth: "570px", marginBottom: "100px" }}
        >
          <h2 className="mb-4 text-3xl font-bold !leading-tight text-black dark:text-white sm:text-4xl md:text-[45px]">
            Our Latest Blogs
          </h2>
          <p className="text-base !leading-relaxed text-body-color md:text-lg">
            There are many variations of passages of Lorem Ipsum available but
            the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-6 lg:gap-x-8 xl:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <div key={idx} className="w-full">
              <div className="group relative overflow-hidden rounded-sm bg-gray-800 shadow-one duration-300 hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark">
                <Link
                  href={post.link}
                  className="relative block aspect-[37/22] w-full"
                >
                  <span className="absolute right-6 top-6 z-20 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold capitalize text-white">
                    {post.category}
                  </span>
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </Link>

                <div className="p-6 sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
                  <h3>
                    <Link
                      href={post.link}
                      className="mb-4 block text-xl font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary sm:text-2xl"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mb-6 border-b border-body-color border-opacity-10 pb-6 text-base font-medium text-body-color dark:border-white dark:border-opacity-10">
                    {post.description}
                  </p>

                  <div className="flex items-center">
                    <div className="mr-5 flex items-center border-r border-body-color border-opacity-10 pr-5 dark:border-white dark:border-opacity-10 xl:mr-3 xl:pr-3 2xl:mr-5 2xl:pr-5">
                      <div className="mr-4">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full">
                          <Image
                            src={post.author.avatar}
                            alt={post.author.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className="w-full">
                        <h4 className="mb-1 text-sm font-medium text-dark dark:text-white">
                          By {post.author.name}
                        </h4>
                        <p className="text-xs text-body-color">
                          {post.author.role}
                        </p>
                      </div>
                    </div>
                    <div className="inline-block">
                      <h4 className="mb-1 text-sm font-medium text-dark dark:text-white">
                        Date
                      </h4>
                      <p className="text-xs text-body-color">{post.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
