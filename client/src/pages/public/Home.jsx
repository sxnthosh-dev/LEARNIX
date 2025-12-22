import { Outlet } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Hero from "../../components/common/Hero";
import Footer from "../../components/common/Footer";
import Contacts from "../../components/common/Contacts";
import Contact from "../students/Contacts";

export default function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Hero />
      <Contacts />
      <Footer />
      <Contact />
    </>
  );
}