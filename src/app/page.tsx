"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md p-4 fixed w-full top-0 z-10">
        <nav className="flex justify-center gap-8 font-medium">
          <button
            onClick={() => setActivePage("home")}
            className={`hover:text-blue-600 ${activePage === "home" ? "text-blue-600 font-bold" : ""}`}
          >
            Home
          </button>
          <button
            onClick={() => setActivePage("about")}
            className={`hover:text-blue-600 ${activePage === "about" ? "text-blue-600 font-bold" : ""}`}
          >
            About
          </button>
          <button
            onClick={() => setActivePage("contact")}
            className={`hover:text-blue-600 ${activePage === "contact" ? "text-blue-600 font-bold" : ""}`}
          >
            Contact
          </button>
        </nav>
      </header>

      <main className="flex-1 pt-24 px-6">
        {/* Home Page */}
        {activePage === "home" && (
          <section className="text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
            <p className="text-lg text-gray-600 mb-6">
              Ye Home Page hai jo Next.js aur Tailwind CSS ke sath build kiya gaya hai.
            </p>
            <img
              src="/home.jpg"
              alt="Home"
              className="mx-auto rounded-lg shadow-lg w-72 h-72 max-w-md"
            />
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4">About Us</h2>
            <p className="text-lg text-gray-600">
              Ye About Page hai. Yahan aap project ke mission aur details dekh saktay ho.
            </p>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="text-center">
            <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
            <p className="text-lg text-gray-600 mb-4">Aap hum se yahan rabta kar saktay ho:</p>
            <div className="space-y-2">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-blue-600 hover:underline">
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a href="tel:+923458229007" className="block text-blue-600 hover:underline">
                📞 345 8229007
              </a>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} My Website | Built with Next.js 15 & Tailwind CSS
      </footer>
    </div>
  )
}

export default Page
