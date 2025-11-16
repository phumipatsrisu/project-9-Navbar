import React, { useState } from "react";
import { FaBars } from "react-icons/fa";
import { links, social } from "../data";

const Navbar = () => {
  const [showLinks, setShowLinks] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <img
            className="w-12"
            src="https://upload.wikimedia.org/wikipedia/commons/1/13/ChatGPT-Logo.png"
            alt=""
          />
          <button
            onClick={() => setShowLinks(!showLinks)}
            className="text-2xl md:hidden"
          >
            <FaBars />
          </button>

          <ul className="hidden md:flex gap-6 font-medium">
            {links.map((link) => {
              const { id, url, text } = link;
              return (
                <li key={id}>
                  <a
                    href={url}
                    className="text-gray-700 hover:text-blue-500 transition"
                  >
                    {text}
                  </a>
                </li>
              );
            })}
          </ul>

          <ul className="hidden md:flex gap-4 text-xl text-blue-600">
            {social.map((item) => {
              const { id, url, icon: Icon } = item;
              return (
                <li key={id}>
                  <a href={url}>
                    <Icon className="hover:text-blue-800 transition" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Drop Down */}
        {showLinks && (
          <div className="md:hidden mt-3 border-t pt-3">
            <ul className="flex flex-col gap-2 mb-4">
              {links.map((link) => {
                const { id, url, text } = link;
                return (
                  <li key={id}>
                    <a
                      href={url}
                      className="block py-2 text-gray-700 hover:text-blue-500"
                    >
                      {text}
                    </a>
                  </li>
                );
              })}
            </ul>

            <ul className="flex gap-2 text-2xl text-blue-600">
              {social.map((item) => {
                const { id, url, icon: Icon } = item;
                return (
                  <li key={id}>
                    <a href={url}>
                      <Icon className="hover:text-blue-800 transition" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
