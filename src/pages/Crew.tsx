import { useState, useEffect } from "react";
import "./Crew.css";
import { crew } from "../data";

function Crew() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    document.body.classList.add("crew");
    return () => {
      document.body.classList.remove("crew");
    };
  }, []);

  const currentMember = crew[currentIndex];

  return (
    <main id="main" className="grid-container grid-container--crew">
      <h1 className="numbered-title">
        <span aria-hidden="true">02</span> Meet your crew
      </h1>

      <div className="crew-content-grid">
        <div className="crew-details-wrapper">
          <article className="crew-details">
            <header>
              <h2 className="fs-600 ff-serif crew-role">
                {currentMember.role}
              </h2>
              <p className="fs-700 ff-serif">{currentMember.name}</p>
            </header>
            <p className="crew-bio">{currentMember.bio}</p>
          </article>

          <div className="dot-indicators flex">
            {crew.map((member, index) => (
              <button
                key={member.name}
                aria-selected={currentIndex === index}
                onClick={() => setCurrentIndex(index)}
              >
                <span className="sr-only">{member.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="crew-image-container">
          <img
            className="crew-image"
            src={currentMember.images.png}
            alt={currentMember.name}
          />
        </div>
      </div>
    </main>
  );
}

export default Crew;
