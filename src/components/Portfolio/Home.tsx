import { useRef} from "react";
import Image from "/Nahom/Photos/Favorites/33922865898_0b96c2a744_z.jpg";
import { motion, useInView } from "framer-motion";

const Home = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: [0, 0.2, 0.4, 1],
      transition: {
      staggerChildren: 0.6,
      duration: 4,
      },
    },
  }

  const childVariants = {
      hidden: { x: -350, opacity: 0},
      show: { x: 0, opacity: 1, transition: {duration: 1.3} },
  }

  const buttonVariant = {
    hidden: {opacity: 0, boxShadow: "0px 0px 0px aliceblue"},
    show: {opacity: 1, transition:{duration: 2, delay: 2.5}}
  }

  const imageVariant = {
    hidden: {filter: "blur(0.5rem)"},
    show: {filter: "blur(0px)", transition:{duration: 3}}
  }

  return (
    <div className="Home" id="Home">
      <motion.img src={Image} alt="" variants={imageVariant} initial="hidden" animate={isInView ? "show" : "hidden"}/>
      <motion.div 
        className="container" 
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        <motion.h1 variants={childVariants}>
          My <span className="linePlace"></span>
        </motion.h1>
        <motion.h1 variants={childVariants}>Portfolio</motion.h1>
        <motion.p variants={childVariants}>
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aut
          asperiores nulla fugit doloribus quo aliquam eveniet tenetur quis cum
          repudiandae ea doloremque officiis, vitae voluptas possimus facere
          enim ducimus pariatur?
        </motion.p>
        <div className="testing">
          <a href="#About" style={{textDecoration: "none"}}>
            <motion.button
            variants={buttonVariant}
            whileHover={{ scale: 1.08, rotate: 2, boxShadow: "0px 0px 5px aliceblue"}}
            transition={{ type: "spring", stiffness: 100, damping: 8 }}
            whileTap={{ scale: 0.99 }}
            >
              Explore 
            </motion.button>
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
