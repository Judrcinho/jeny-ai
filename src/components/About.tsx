import Image from "next/image";
import portrait from "../../IMG_3333.jpeg";
export function About() {
  return (
    <section className="about" id="about">
      <div>
        <Image
          src={portrait}
          sizes="(max-width:820px) 90vw, 350px"
          alt="Jeny outdoors with a dog"
          loading="lazy"
        />
      </div>
      <div>
        <p className="label">A little about me</p>
        <h2>Hi, I’m Jeny.</h2>
        <p>
          I live on Sydney’s Northern Beaches. I’ve worked in software
          engineering, product management and AI, and my favourite part of the
          job is sitting down with someone and asking, “Can you show me how you
          do that today?”
        </p>
        <p>
          I’d love to hear about the jobs that keep you at your desk after
          closing time. We’ll start with one and see how much of it we can take
          off your hands.
        </p>
      </div>
    </section>
  );
}
