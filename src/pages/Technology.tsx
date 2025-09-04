import { useState, useEffect } from "react";
import "./Technology.css";
import { technology } from "../data";

function Technology() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    document.body.classList.add("technology");
    return () => {
      document.body.classList.remove("technology");
    };
  }, []);

  const currentTech = technology[currentIndex];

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

      <div className="tech-content-grid">
        <div className="tech-details-wrapper">
          <div className="number-indicators flex">
            {technology.map((tech, index) => (
              <button
                key={tech.name}
                aria-selected={currentIndex === index}
                onClick={() => setCurrentIndex(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <article className="tech-details">
            <header>
              <p className="terminology-text">The terminology…</p>
              <h2 className="tech-name">{currentTech.name}</h2>
            </header>
            <p className="tech-description">{currentTech.description}</p>
          </article>
        </div>

        <div className="tech-image-container">
          <img className="tech-image" src={imageUrl} alt={currentTech.name} />
        </div>
      </div>
    </main>
  );
}

export default Technology;
