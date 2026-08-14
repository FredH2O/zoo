import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";

function MainLayout() {
  return (
    <>
      <ScrollToTopButton />
      <Navbar />

      <main className="min:h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default MainLayout;
