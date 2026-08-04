import { motion, useInView } from "framer-motion";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import Image from "../../assets/GameDevelopment.png";
import Image2 from "../../assets/15-Facts-About-Coding-Every-Kid-Should-Know.png";
import Image3 from "../../assets/10-Most-Popular-Types-of-Websites.webp";
import {
  FaJs,
  FaPython,
  FaNodeJs,
  FaReact,
  FaUnity,
  FaHtml5,
  FaCss3Alt,
  FaChild as ChildIcon,
  FaMale as AdultIcon,
  FaUniversity as SchoolIcon,
  FaHandPointDown as HandIcon,
} from "react-icons/fa";
import { useRef, useState } from "react";
import { SiBlender, SiCplusplus } from "react-icons/si";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });
  const ref2 = useRef(null);
  const isInView2 = useInView(ref2, { amount: 0, once: true });
  const [isHovered, setIsHovered] = useState(false);
  const [isHovered2, setIsHovered2] = useState(false);
  const [isHovered3, setIsHovered3] = useState(false);

  const textsVariants = {
    hidden: { opacity: 0, filter: "blur(1.5rem)", y: 20 },
    show: {
      y: 0,
      opacity: 1,
      filter: "blur(0rem)",
      transition: { duration: 0.7 },
    },
  };

  const cardsContainerVariants = {
    hidden: { filter: "blur(0.5rem)" },
    show: {
      filter: "blur(0px)",
      transition: { duration: 1.5, staggerChildren: 0.4},
    },
  };

  const cardsVariants = {
    hidden: { x: -200, opacity: 0, filter: "blur(0.5rem)" },
    show: {
      x: 0,
      filter: "blur(0px)",
      opacity: 1,
      transition: { duration: 0.9 },
    },
  };

  return (
    <div id="About" className="About">
      <motion.div>
        <h2 ref={ref2} className="subHeader">Introduction</h2>
        <motion.h1 variants={textsVariants} animate={isInView2 ? "show" : "hidden"}>About me.</motion.h1>
      </motion.div>
      <VerticalTimeline className="something2">
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid beige" }}
          date="2020 - 2021"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={<ChildIcon />}
        >
          <h3 className="vertical-timeline-element-title">High school</h3>
          <h4 className="vertical-timeline-element-subtitle mt-2">9th Grade</h4>
          <ul className="mt-3">
            <li>
              Started learning C++ and C# due to my passion for game development
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid  beige" }}
          date="2021 - 2022"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={<ChildIcon />}
        >
          <h4 className="vertical-timeline-element-subtitle">10th Grade</h4>
          <ul className="mt-3">
            <li>
              Began learning Unity{" "}
              <FaUnity style={{ fontSize: "25px" }}></FaUnity> and focused on 2D
              projects
            </li>
            <li>
              Started designing 3D models on Blender{" "}
              <SiBlender style={{ fontSize: "25px" }}></SiBlender>
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid  beige" }}
          date="2022 - 2023"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={
            <AdultIcon
              style={{ height: "30px", transform: "translateY(-3.5px)" }}
            />
          }
        >
          <h4 className="vertical-timeline-element-subtitle">11th Grade</h4>
          <ul className="mt-3">
            <li>
              Started doing 3D projects on Unity as my skills on Blender
              progressed.
            </li>
            <li>
              Started learning Javascript <FaJs fontSize={"22px"}></FaJs> and
              HTML <FaHtml5 fontSize={"22px"}></FaHtml5>.
            </li>
            <li>
              Became the president of my school's IT club and won a regional
              club competition across other schools.
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid  beige" }}
          date="2023 - 2024"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={
            <AdultIcon
              style={{ height: "30px", transform: "translateY(-3.5px)" }}
            />
          }
        >
          <h4 className="vertical-timeline-element-subtitle">12th Grade</h4>
          <ul className="mt-3">
            <li>
              Created a new club named "My Mentor" focused on teaching freshmen
              about Javascript <FaJs fontSize={"22px"}></FaJs>, HTML{" "}
              <FaHtml5 fontSize={"22px"}></FaHtml5>, CSS{" "}
              <FaCss3Alt fontSize={"22px"}></FaCss3Alt>, C# and Unity{" "}
              <FaUnity fontSize={"22px"}></FaUnity>
            </li>
            <li>
              Designed and hosted a website with a friend that could teach
              students about HTML, CSS and Python
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid  beige" }}
          date="2024 - 2025"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={<SchoolIcon />}
        >
          <h3 className="vertical-timeline-element-title">University</h3>
          <h4 className="vertical-timeline-element-subtitle mt-2">Freshman</h4>
          <ul className="mt-3">
            <li>
              Earned a Presidential Scholarship at AAU 
            </li>

            <li>
              Learned React <FaReact fontSize={"22px"}></FaReact>, and
              currently experimenting with Javascript.
            </li>

           <li>
              Cumulative GPA: 3.91.
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          contentStyle={{
            background: "rgb(28, 28, 28)",
            color: "aliceblue",
            fontFamily: "Times new Roman",
            fontSize: "17px",
          }}
          contentArrowStyle={{ borderRight: "10px solid  beige" }}
          date="2025 - current"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 0.7)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={<SchoolIcon />}
        >
          <h4 className="vertical-timeline-element-subtitle mt-2">Sophomore</h4>
          <ul className="mt-3">
            <li>
              Got an internship at<a href="https://miranapm.com/" target="_blank">MiranaPM</a>softwares.
            </li>

            <li>
              Learned Node <FaNodeJs fontSize={"22px"}></FaNodeJs>, ExpressJS, and
              databases.
            </li>

           <li>
              Cumulative GPA: 3.93.
            </li>
          </ul>
        </VerticalTimelineElement>
        <VerticalTimelineElement
          id="Skills"
          contentStyle={{ color: "lime" }}
          date="Overview of Skills"
          iconStyle={{
            background: "rgb(107, 35, 143)",
            color: "rgba(255, 255, 255, 1)",
            boxShadow: "0 0 15px 4px rgba(153, 50, 204, 0.6)",
          }}
          icon={<HandIcon />}
        />
      </VerticalTimeline>
      <motion.div
        className="cardsContainer"
        ref={ref}
        variants={cardsContainerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        <motion.div
          className="Cards"
          variants={cardsVariants}
          onHoverStart={() => {
            setIsHovered(true);
          }}
          onHoverEnd={() => {
            setIsHovered(false);
          }}
          whileHover={{
            translateZ: "30px",
            boxShadow: "4px 4px 3px 0px black",
          }}
          transition={{ type: "spring", stiffness: 100, damping: 18 }}
        >
          <motion.span
            className="icon-row"
            initial={{ y: 0 }}
            animate={isHovered ? { y: "-110px" } : {}}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
          >
            <motion.div
              animate={
                isHovered ? { x: "-150px", rotate: -20 } : { rotate: 20 }
              }
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <FaHtml5 className="icons" />
            </motion.div>
            <motion.div
              animate={isHovered ? { y: "-30px" } : {}}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <FaReact className="icons" />
            </motion.div>
            <motion.div
              animate={isHovered ? { x: "150px", rotate: 20 } : { rotate: -20 }}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <FaCss3Alt className="icons" />
            </motion.div>
          </motion.span>
          <div className="cardTextContainer">
            <img src={Image3} alt="" />
            <h2>Web Development</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore
              beatae sint nostrum recusandae molestias pariatur adipisci
              reprehenderit, illum expedita quia facilis ab eius earum
              exercitationem facere maiores nisi itaque. Exercitationem.
            </p>
            <a href="#Projects">
              <motion.button
                className="AboutButton"
                initial={{ boxShadow: "0px 0px 0px darkviolet" }}
                whileHover={{
                  scale: 1.08,
                  rotate: 2,
                  boxShadow: "0px 0px 5px darkviolet",
                }}
                transition={{ type: "spring", stiffness: 100, damping: 8 }}
                whileTap={{ scale: 0.99 }}
              >
                Projects!
              </motion.button>
            </a>
          </div>
        </motion.div>
        <motion.div
          className="Cards"
          variants={cardsVariants}
          onHoverStart={() => {
            setIsHovered2(true);
          }}
          onHoverEnd={() => {
            setIsHovered2(false);
          }}
          whileHover={{
            translateZ: "30px",
          }}
          transition={{ type: "spring", stiffness: 100, damping: 8 }}
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={
              isInView
                ? { rotate: [0, -7, 4, -3, 0] }
                : {}
            }
            transition={{ duration: 4, ease: "easeInOut", delay: 0.88 }}
            style={{
              transformOrigin: "top center",
              display: "inline-block",
              width: "100%",
              height: "100%",
            }}
          >
            <motion.span
              className="icon-row"
              initial={{ y: "430px" }}
              animate={isHovered2 ? { y: "540px" } : {}}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
            >
              <motion.div
                animate={
                  isHovered2 ? { x: "-150px", rotate: -20 } : { rotate: 20 }
                }
                transition={{ type: "spring", stiffness: 160, damping: 16 }}
                style={{ display: "inline-block" }}
              >
                C #
              </motion.div>
              <motion.div
                animate={isHovered2 ? { y: "30px" } : {}}
                transition={{ type: "spring", stiffness: 160, damping: 16 }}
                style={{ display: "inline-block" }}
              >
                <FaUnity className="icons" />
              </motion.div>
              <motion.div
                animate={
                  isHovered2 ? { x: "150px", rotate: 20 } : { rotate: -20 }
                }
                transition={{ type: "spring", stiffness: 160, damping: 16 }}
                style={{ display: "inline-block" }}
              >
                <SiBlender className="icons" />
              </motion.div>
            </motion.span>
            <div className="cardTextContainer">
              <img src={Image} alt="" />
              <h2>Game Development</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Inventore beatae sint nostrum recusandae molestias pariatur
                adipisci reprehenderit, illum expedita quia facilis ab eius
                earum exercitationem facere maiores nisi itaque. Exercitationem.
              </p>
              <a href="#Projects">
                <motion.button
                  className="AboutButton"
                  initial={{ boxShadow: "0px 0px 0px darkviolet", textAlign: "center" }}
                  whileHover={{
                    scale: 1.08,
                    rotate: 0,
                    boxShadow: "0px 0px 5px darkviolet", textAlign: "center"
                  }}
                  transition={{ type: "spring", stiffness: 100, damping: 8 }}
                  whileTap={{ scale: 0.99 }}
                >
                  Projects!
                </motion.button>
              </a>
            </div>
          </motion.div>
        </motion.div>
        <motion.div
          className="Cards"
          variants={cardsVariants}
          onHoverStart={() => {
            setIsHovered3(true);
          }}
          onHoverEnd={() => {
            setIsHovered3(false);
          }}
          whileHover={{
            translateZ: "30px",
            boxShadow: "-4px 4px 4px 0px black",
          }}
          transition={{ type: "spring", stiffness: 100, damping: 8 }}
        >
          <motion.span
            className="icon-row"
            initial={{ y: 0 }}
            animate={{ y: isHovered3 ? "-110px" : "0px" }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
          >
            <motion.div
              animate={
                isHovered3 ? { x: "-150px", rotate: -20 } : { rotate: 20 }
              }
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <FaPython className="icons" />
            </motion.div>
            <motion.div
              animate={isHovered3 ? { y: "-30px" } : {}}
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <SiCplusplus className="icons" />
            </motion.div>
            <motion.div
              animate={
                isHovered3 ? { x: "150px", rotate: 20 } : { rotate: -20 }
              }
              transition={{ type: "spring", stiffness: 160, damping: 16 }}
              style={{ display: "inline-block" }}
            >
              <FaJs className="icons" />
            </motion.div>
          </motion.span>
          <div className="cardTextContainer">
            <img src={Image2} alt="" />
            <h2>Programming Languages</h2>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore
              beatae sint nostrum recusandae molestias pariatur adipisci
              reprehenderit, illum expedita quia facilis ab eius earum
              exercitationem facere maiores nisi itaque. Exercitationem.
            </p>
            <a href="https://ethiocoding.et/" target="_blank">
              <motion.button
                className="AboutButton"
                initial={{ boxShadow: "0px 0px 0px darkviolet" }}
                whileHover={{
                  scale: 1.08,
                  rotate: -2,
                  boxShadow: "0px 0px 5px darkviolet",
                }}
                transition={{ type: "spring", stiffness: 100, damping: 8 }}
                whileTap={{ scale: 0.99 }}
              >
                Projects!
              </motion.button>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;
