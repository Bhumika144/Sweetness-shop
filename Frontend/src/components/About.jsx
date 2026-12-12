
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=1000"
          alt="Beautifully prepared bakery treats"
        />
      </div>

      <div className="about-content">
        <p className="about-subtitle">A LITTLE ABOUT US</p>

        <h2>
          Every cake tells
          <br />
          a <span>sweet story.</span>
        </h2>

        <p className="about-description">
          At The Cake Shop, we believe that life's sweetest moments
          deserve something special. That's why every cake is made
          with care, quality ingredients and a passion for baking.
        </p>

        <p className="about-description">
          From little celebrations to unforgettable milestones,
          we're here to make every occasion a little sweeter.
        </p>

        <Link to="/about" className="about-link">
          Discover Our Story <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default About;
