import { FaArrowUp } from "react-icons/fa";

function ScrollToTopButton() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <button
      className="fixed bg-accent cursor-pointer border z-100 bottom-6 right-6 rounded-full p-3 animate-bounce hover:bg-accent/80 active:translate-y-2 duration-75 transition-all"
      onClick={scrollToTop}
    >
      <FaArrowUp />
    </button>
  );
}

export default ScrollToTopButton;
