import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const container = document.querySelector(".work-container");
    if (box.length > 0 && container) {
      const rectLeft = container.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              name: "3D Portfolio",
              category: "Web Development",
              tools: "React, Three.js, GSAP",
              image: "/images/port_3d.png"
            },
            {
              name: "E-commerce App",
              category: "Full Stack",
              tools: "Next.js, PostgreSQL, Django",
              image: "/images/port_ecom.png"
            },
            {
              name: "AI Automation",
              category: "Backend",
              tools: "Python, n8n, PostgreSQL",
              image: "/images/port_ai.png"
            },
            {
              name: "Fintech Dashboard",
              category: "UI/UX Design",
              tools: "React, Tailwind, MySQL",
              image: "/images/port_fintech.png"
            },
            {
              name: "Social Platform",
              category: "Web App",
              tools: "Node.js, Express, React",
              image: "/images/port_social.png"
            },
            {
              name: "Creative Agency",
              category: "Motion Design",
              tools: "GSAP, Blender, Three.js",
              image: "/images/port_creative.png"
            },
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
