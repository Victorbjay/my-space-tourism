import { useState, useEffect } from "react";
import "./Technology.css";
import { technology } from "../data";

function Technology() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Set the body class for the background image
  useEffect(() => {
    document.body.classList.add("technology");
    return () => {
      document.body.classList.remove("technology");
    };
  }, []);

  const currentTech = technology[currentIndex];

  // A function to determine which image to show based on screen width
  const getImageUrl = () => {
    return window.innerWidth >= 900
      ? currentTech.images.portrait
      : currentTech.images.landscape;
  };

  const [imageUrl, setImageUrl] = useState(getImageUrl());

  useEffect(() => {
    const handleResize = () => {
      setImageUrl(getImageUrl());
    };
    window.addEventListener("resize", handleResize);
    // Re-run this effect if the currentTech selection changes, as well as on initial mount
    handleResize();
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [currentTech]);

  return (
    <main id="main" className="grid-container grid-container--technology">
      <h1 className="numbered-title">
        <span aria-hidden="true">03</span> Space launch 101
      </h1>

      {/* This is a two-column grid container */}
      <div className="tech-content-grid">
        {/* Left Column: Numbered buttons and text details */}
        <div className="tech-details-wrapper">
          <div className="number-indicators flex">
            {technology.map((tech, index) => (
              <button
                key={tech.name}
                aria-selected={currentIndex === index}
                className="ff-serif fs-600"
                onClick={() => setCurrentIndex(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <article className="tech-details">
            <header>
              <p className="fs-400 ff-sans-cond uppercase letter-spacing-2">
                The terminology…
              </p>
              <h2 className="fs-700 ff-serif uppercase">{currentTech.name}</h2>
            </header>
            <p>{currentTech.description}</p>
          </article>
        </div>

        {/* Right Column: Image */}
        <div className="tech-image-container">
          <img className="tech-image" src={imageUrl} alt={currentTech.name} />
        </div>
      </div>
    </main>
  );
}

export default Technology;
