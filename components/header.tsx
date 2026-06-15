"use client";

import { useEffect, useState } from "react";
import Nav from "./nav";
import NavMobile from "./navMobile";
import Socials from "./socials";

export default function Header() {
  const [bg, setBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setBg(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <header
      className={`${
        bg ? "bg-tertiary h-20" : "h-24"
      } flex items-center fixed top-0 w-full text-white z-10 transition-all duration-300`}>
      <div className="container mx-auto h-full flex items-center justify-between">
        {/* logo */}
        <a href="#">
          {/* <img src={Logo} alt="" /> */}
          <h2 className="text-bold text-2xl">Baso Afriza</h2>
        </a>
        {/* nav */}
        <div className="hidden lg:block">
          <Nav />
        </div>
        {/* socials */}
        <div className="hidden lg:block">
          <Socials />
        </div>
        {/* Nav mobile */}
        <div
          className=" lg:hidden
        ">
          <NavMobile />
        </div>
      </div>
    </header>
  );
}
