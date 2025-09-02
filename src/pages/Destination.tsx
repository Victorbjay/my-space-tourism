import { useState, useEffect } from "react";
import "./Destination.css";
import { destinations } from "../data";

function Destination() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Set the body class for the background image
  useEffect(() => {
    document.body.classList.add("destination");
    return () => {
      document.body.classList.remove("destination");
    };
  }, []);

  const currentDestination = destinations[currentIndex];

  return (
    <main id="main" className="grid-container grid-container--destination">
      <h1 className="numbered-title">
        <span aria-hidden="true">01</span> Pick your destination
      </h1>

      <div className="destination-content-grid">
        <div className="image-container">
          <img
            className="destination-image"
            src={currentDestination.images.png}
            alt={`The ${currentDestination.name}`}
          />
        </div>

        <div className="text-content">
          <div className="tab-list underline-indicators flex">
            {destinations.map((destination, index) => (
              <button
                key={destination.name}
                aria-selected={currentIndex === index}
                className="uppercase ff-sans-cond text-light letter-spacing-2"
                onClick={() => setCurrentIndex(index)}
              >
                {destination.name}
              </button>
            ))}
          </div>

          <article className="destination-info">
            <h2 className="fs-800 uppercase ff-serif">
              {currentDestination.name}
            </h2>
            <p>{currentDestination.description}</p>

            <div className="destination-meta">
              <div className="meta-grid">
                <div>
                  <h3 className="text-light fs-200 uppercase light">
                    Avg. distance
                  </h3>
                  <p className="ff-serif">{currentDestination.distance}</p>
                </div>
                <div>
                  <h3 className="text-light fs-200 uppercase">
                    <span className="light">Est. travel time</span>
                  </h3>
                  <p className="ff-serif">{currentDestination.travel}</p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}

export default Destination;
