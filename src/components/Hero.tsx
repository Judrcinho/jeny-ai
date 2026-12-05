import { VoiceAnimation } from "./VoiceAnimation";
export function Hero() {
  return (
    <header className="hero">
      <div>
        <p className="label">Sydney’s Northern Beaches</p>
        <h1>
          Who answers <em>after hours?</em>
        </h1>
        <p className="intro">
          I’m Jeny, a software engineer on Sydney’s Northern Beaches. I help
          small businesses answer missed calls, follow up with customers and
          spend less time on admin.
        </p>
        <div className="actions">
          <a className="btn" href="#contact">
            Tell me what you need
          </a>
          <a href="#work">See examples ↓</a>
        </div>
      </div>
      <VoiceAnimation />
    </header>
  );
}
