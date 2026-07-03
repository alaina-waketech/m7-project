function ProjectCard({ title, description, image, technologies, link }) {
  return (
    <article
      className="project-card"
      class="p-3 mb-2 bg-dark
     text-white"
    >
      <h3>{title}</h3>
      <img
        src={image}
        alt={`Screenshot of ${title} project`}
        width="250"
        class="m-3"
      />
      <p class="m-2">{description}</p>
      <p>
        <strong>Technologies:</strong> {technologies}
      </p>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer">
          View Project
        </a>
      )}
    </article>
  );
}

export default ProjectCard;
