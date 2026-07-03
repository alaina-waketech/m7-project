import ProjectCard from "./ProjectCard";
import project1Img from "../assets/project1.png";
import project2Img from "../assets/project2.png";
import project3Img from "../assets/project3.png";

const projects = [
  {
    id: 1,
    title: "Weather App",
    description:
      "This project uses WeatherAPI to create a weather app that you can add multiple cities.",
    image: project1Img,
    technologies: "Vue, HTML, CSS, JavaScript",
    link: "https://alaina-waketech.github.io/weather-app-final/",
  },
  {
    id: 2,
    title: "Macon County Mock Website",
    description:
      "I was asked to redesign the website for Macon County, NC for a school assignment.",
    image: project2Img,
    technologies: "HTML, CSS, Bootstrap",
    link: "https://alaina-waketech.github.io/MaconFinal/",
  },
  {
    id: 3,
    title: "Task Manager",
    description:
      "Task manager app that allows you to create and edit a to-do list",
    image: project3Img,
    technologies: "Javascript, HTML, CSS",
    link: "https://alaina-waketech.github.io/jsfinal/",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2
        class="p-3 mb-2 bg-dark
     text-white"
      >
        Projects
      </h2>
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            image={project.image}
            technologies={project.technologies}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
