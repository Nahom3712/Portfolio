import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const Header = () => {
  const aVariant = {
    initial: {
      x: -200,
      filter: "blur(0.4rem)",
      opacity: 0,
      color: "aliceblue",
    },
    animate: {
      x: 0,
      filter: "blur(0rem)",
      opacity: 1,
      transition: { duration: 1.5 },
    },
  };

  const divVariant = {
    initial: {},
    animate: {
      transition: { duration: 1, staggerChildren: 0.4, delayChildren: 0.8 },
    },
  };

  const linkVariants = {
    initial: { y: -30, opacity: 0, color: "aliceblue" },
    animate: {
      y: 0,
      opacity: [0, 0.1, 1],
      transition: { duration: 0.8 },
    },
  };

  const [showHeader, setShowHeader] = useState(true);
  const [showColor, setShowColor] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY) {
        setShowHeader(true); // scrolling up
      } else {
        setShowHeader(false); // scrolling down
      }
      setLastScrollY(currentScrollY);
    };


    if (window.scrollY == 0) {
      setShowColor(true);
    } else {
      setShowColor(false);
    }

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

  return (
    <nav
      className={showHeader ? "visibleHeader" : "hiddenHeader"}
      style={
        showColor
          ? { backgroundColor: "rgba(50, 50, 50, 1)" }
          : { backgroundColor: "rgba(50, 50, 50, 0)" }
      }
    >
      <motion.button
        className="headerName"
        variants={aVariant}
        onClick={scrollToTop}
        initial="initial"
        animate="animate"
        whileHover={{ scale: 1.1, textShadow: "0px 0px 1.5px aliceblue"}}
        transition={{ type: "spring", stiffness: 100, damping: 8 }}
      >
        Nahom Daniel
      </motion.button>
      <motion.div
        className="nav-links"
        variants={divVariant}
        initial="initial"
        animate="animate"
      >
        <ul>
          <li>
            <motion.a
              variants={linkVariants}
              whileHover={{ scale: 1.1, color: "aliceblue", textShadow: "0px 0px 1px aliceblue" }}
              transition={{ type: "spring", stiffness: 100, damping: 8 }}
              href="#About"
            >
              About
            </motion.a>
          </li>
          <li>
            <motion.a
              variants={linkVariants}
              whileHover={{ scale: 1.1, color: "aliceblue", textShadow: "0px 0px 1px aliceblue" }}
              transition={{ type: "spring", stiffness: 100, damping: 8 }}
              href="#Skills"
            >
              Skills
            </motion.a>
          </li>
          <li>
            <motion.a
              variants={linkVariants}
              whileHover={{ scale: 1.1, color: "aliceblue", textShadow: "0px 0px 1px aliceblue" }}
              transition={{ type: "spring", stiffness: 100, damping: 8 }}
              href="#Projects"
            >
              Projects
            </motion.a>
          </li>
          <li>
            <motion.a
              variants={linkVariants}
              whileHover={{ scale: 1.1, color: "aliceblue", textShadow: "0px 0px 1px aliceblue" }}
              transition={{ type: "spring", stiffness: 100, damping: 8 }}
              href="#Contacts"
            >
              Contacts
            </motion.a>
          </li>
        </ul>
      </motion.div>
    </nav>
  );
};

export default Header;
