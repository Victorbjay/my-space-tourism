import { useEffect } from "react";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  // This hook adds the 'home' class to the body when the component mounts,
  // and removes it when it unmounts.
  useEffect(() => {
    document.body.classList.add("home");
    return () => {
      document.body.classList.remove("home");
    };
  }, []);

  return (
    // Added 'container' class for width constraints and 'grid' for layout
    <main id="main" className="grid container grid-container--home">
      <div>
        <h1 className="text-light fs-500 ff-sans-cond uppercase letter-spacing-1 fw-regular">
          So, you want to travel to
          <span className="d-block ff-serif fs-900 text-white">Space</span>
        </h1>
        <p>
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>
      <div>
        <Link to="/destination" className="large-button uppercase ff-serif">
          Explore
        </Link>
      </div>
    </main>
  );
}

export default Home;
