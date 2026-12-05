import { ContactForm } from "./ContactForm";
export function Contact() {
  return (
    <section id="contact">
      <div>
        <p className="label">Free pilot · 3 small businesses</p>
        <h2>What would you like to take off your plate?</h2>
        <p>
          Tell me about one task you keep putting off and the tools you use. A
          couple of sentences is plenty.
        </p>
        <p>
          If we’re a good fit, you’ll work directly with me. We’ll walk through
          the task, agree on one automation and test it together.
        </p>
        <details id="faq">
          <summary>What’s free?</summary>
          <p>
            For the three businesses I select, my work on one agreed automation
            is free. I’ll check with you before we use any paid software.
          </p>
        </details>
        <details>
          <summary>Do I need to know anything about AI?</summary>
          <p>
            No. Show me how you do the job today and I’ll explain the simplest
            way to make it easier.
          </p>
        </details>
        <details>
          <summary>What happens afterwards?</summary>
          <p>
            I’d love your honest feedback. Any further work is optional, and
            I’ll only share an anonymised case study with your approval.
          </p>
        </details>
      </div>
      <ContactForm />
    </section>
  );
}
