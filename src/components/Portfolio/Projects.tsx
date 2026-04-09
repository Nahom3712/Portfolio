import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FaPython, FaReact, FaUnity } from "react-icons/fa";

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.4,
      },
    },
  };

  const buttonVariant = {
    hidden: { x: -50, opacity: 0 },
    show: {
      opacity: 1,
      x: 0,
      transition: {duration: 0.7}
    },
  };

  const [activeTab, setActiveTab] = useState("web");

  return (
    <div className="Projects" id="Projects">
      <motion.div
        ref={ref}
        className="projectsButtonContainer"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
      >
        <motion.div variants={buttonVariant}>
          <button
            onClick={() => setActiveTab("web")}
            className={activeTab === "web" ? "buttonActive" : "buttonInactive"}
          >
            <FaReact size={40} />
            Web Development
          </button>
        </motion.div>
        <motion.div variants={buttonVariant}>
          <button
            onClick={() => setActiveTab("game")}
            className={activeTab === "game" ? "buttonActive" : "buttonInactive"}
          >
            <FaUnity size={40} />
            Game Development
          </button>
        </motion.div>
        <motion.div variants={buttonVariant}>
          <button
            onClick={() => setActiveTab("code")}
            className={activeTab === "code" ? "buttonActive" : "buttonInactive"}
          >
            <FaPython size={40} />
            Programming 
          </button>
        </motion.div>
      </motion.div>
      <motion.div className="projectsTextContainer">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab} // unique key based on tab
            initial={{ x: 25, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -25, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "web" && (
              <div>
                <h1>Web Development</h1>
                <h3 className="text-secondary">Freelance</h3>
                <ul>
                  <li>
                    <strong>
                      Official School's IT Website:{" "}
                      <a href="http://ethiocoding.et" target="_blank">
                        EthioCoding
                      </a>
                    </strong>
                    <br />
                    <em>Tech Stack:</em> HTML, CSS, JavaScript, Hosting tools
                    <br />
                    <em>Description:</em> Co-developed and launched the official
                    IT website for my school, showcasing club projects, events,
                    and tutorials. Focused on clean UI/UX, responsive design,
                    and performance.
                    <br />
                  </li>
                  <br />

                  <li>
                    <strong>Custom School Login System</strong>
                    <br />
                    <em>Role:</em> Full-stack Developer
                    <br />
                    <em>Tech Stack:</em> Vanilla JavaScript, HTML/CSS
                    <br />
                    <em>Description:</em> Built a lightweight, standalone login
                    system for school devices. Passwords were securely stored
                    locally, designed specifically for offline environments with
                    minimal dependencies.
                  </li>
                  <br />

                  <li>
                    <strong>
                      Web Development Internship – Mirana Technologies
                    </strong>
                    <br />
                    <em>Role:</em> Web Development Intern
                    <br />
                    <em>Description:</em> Interned at an international company
                    specializing in modern web solutions. Gained hands-on
                    experience with client projects, collaboration, and
                    sharpening front-end/back-end skills.
                  </li>
                  <br />
                </ul>
              </div>
            )}
            {activeTab === "game" && (
              <div>
                <h1>Game Development</h1>
                <h3 className="text-secondary">Freelance</h3>
                <ul>
                  <li>
                    <strong>First-Person Shooter – Unity</strong>
                    <br />
                    <em>Role:</em> Solo Developer
                    <br />
                    <em>Engine:</em> Unity
                    <br />
                    <em>Description:</em> Designed and developed a full-featured
                    FPS game from scratch. Implemented player movement, camera
                    control, grappling mechanics, weapon switching, and shooting
                    systems.
                    <br />
                    <em>Highlights:</em> Focused on fluid movement and immersive
                    gameplay with physics-based interactions.
                  </li>
                  <br />

                  <li>
                    <strong>Endless Runner – Unity</strong>
                    <br />
                    <em>Role:</em> Solo Developer
                    <br />
                    <em>Engine:</em> Unity
                    <br />
                    <em>Description:</em> Created an endless runner game
                    inspired by <em>Subway Surfers</em> and <em>Temple Run</em>.
                    Developed procedural level generation, obstacle systems, and
                    increasing difficulty scaling.
                    <br />
                    <em>Highlights:</em> Emphasized smooth pacing and
                    replayability through modular design.
                  </li>
                  <br />

                  <li>
                    <strong>Unity & C# Tutoring</strong>
                    <br />
                    <em>Role:</em> Game Development Tutor
                    <br />
                    <em>Audience:</em> High School Freshmen
                    <br />
                    <em>Description:</em> Taught core Unity and C# concepts,
                    including scripting, game objects, physics, UI, and
                    animations.
                    <br />
                    <em>Highlights:</em> Guided students in building their first
                    playable Unity games and introduced them to game development
                    workflows.
                  </li>
                </ul>
              </div>
            )}
            {activeTab === "code" && (
              <div>
                <h1>Programming Languages</h1>
                <h3 className="text-secondary">Freelance</h3>
                <ul>
                  <li>
                    <strong>Space Raiders Game – C++</strong>
                    <br />
                    <em>Role:</em> Co-Developer
                    <br />
                    <em>Language:</em> C++
                    <br />
                    <em>Description:</em> Collaboratively built a classic 2D
                    space shooter game. Implemented player controls, enemy
                    waves, projectile systems, and collision detection.
                    <br />
                    <em>Highlights:</em> Focused on gameplay loop, responsive
                    controls, and cooperative coding workflow.
                  </li>
                  <br />

                  <li>
                    <strong>Grading & Ranking System – C++</strong>
                    <br />
                    <em>Role:</em> Solo Developer
                    <br />
                    <em>Language:</em> C++
                    <br />
                    <em>Description:</em> Created a command-line grading system
                    that handled multiple student accounts, calculated average
                    scores, assigned ranks, and generated performance remarks.
                    <br />
                    <em>Highlights:</em> Emphasized logic structuring, data
                    handling, and user flow.
                  </li>
                  <br />

                  <li>
                    <strong>Area & Perimeter Calculator – Python</strong>
                    <br />
                    <em>Role:</em> Solo Developer
                    <br />
                    <em>Language:</em> Python
                    <br />
                    <em>Description:</em> Developed an interactive tool using
                    Python’s Turtle graphics to visually demonstrate and
                    calculate area and perimeter for various shapes.
                    <br />
                    <em>Highlights:</em> Combined math logic with creative
                    visual output for an engaging user experience.
                  </li>
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Projects;
