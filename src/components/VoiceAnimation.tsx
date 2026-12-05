import type { CSSProperties } from "react";
export function VoiceAnimation() {
  return (
    <figure aria-label="Example of an after-hours call becoming a callback reminder">
      <figcaption>
        After-hours call <span>7:42 pm</span>
      </figcaption>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 39 }, (_, i) => (
          <i
            key={i}
            style={
              {
                "--h":
                  8 +
                  Math.round(
                    46 * Math.abs(Math.sin(i * 0.67) * Math.sin(i * 0.19)),
                  ) +
                  "px",
                "--d": -i * 83 + "ms",
              } as CSSProperties
            }
          />
        ))}
      </div>
      <div className="bubble">
        “Hi, could someone give me a quote for a leaking tap in Dee Why?”
      </div>
      <div className="bubble reply">
        “Of course. What’s the best time to call you back?”
      </div>
      <div className="result">
        <b>✓</b>
        <div>
          <strong>Callback added</strong>
          <br />
          Tomorrow, 9 am · Dee Why
        </div>
      </div>
    </figure>
  );
}
