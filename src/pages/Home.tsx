import { useEffect } from "react";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    document.body.classList.add("home");
    return () => {
      document.body.classList.remove("home");
    };
  }, []);

  return (
    <main id="main" className="home-container">
      <div className="home-content">
        <h1 className="home-intro-text">
          So, you want to travel to
          <span className="home-main-heading">Space</span>
        </h1>
        <p className="home-body-text">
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
