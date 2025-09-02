import React from "react";
import Header from "../Components/header";
import LatestNews from "../Components/LatestNews";
import Navbar from "../Components/Navbar";
import LeftNavbar from "../Components/LayoutComponent/LeftNavbar";
import RightNavbar from "../Components/LayoutComponent/RightNavbar";

const HomeLayout = () => {
  return (
    <div className="font-poppins">
      <header>
        <Header />
        <section className="w-11/12 mx-auto">
          <LatestNews />
        </section>
      </header>
      <nav className="w-11/12 mx-auto py-2">
        <Navbar />
      </nav>
      <main className="w-11/12 mx-auto pt-5 grid md:grid-cols-12 gap-5">
        <aside className="left col-span-3">
          {" "}
          <LeftNavbar />{" "}
        </aside>
        <section className="col-span-6">Main Content</section>
        <aside className="right col-span-3">
          <RightNavbar></RightNavbar>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
