import { useState } from "react";
import myHeadshot from "../assets/alaina-headshot.jpg";

function About() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="about"
      class="p-3 mb-2 bg-dark
     text-white"
    >
      <h2 class="m-1">About Me</h2>

      <img
        src={myHeadshot}
        alt="Headshot of Alaina Barnes"
        width="200"
        class="m-2"
      />

      <p class="m-2">
        I am a student who really enjoys design and good UIs. I'm learning how
        to build modern, responsive websites with a variety of technologies and
        languages.
      </p>

      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Show Less" : "Show More"}
      </button>

      {showMore && (
        <p class="m-2">
          When I'm not working, I love reading, video games, and travel. I'm
          also a big cat lover 😻.
        </p>
      )}
    </section>
  );
}

export default About;
