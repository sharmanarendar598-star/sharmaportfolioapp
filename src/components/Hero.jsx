import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="hero" className="hero">

      <div className="hero-left">

        <p>HEY THERE!</p>

        <h1>
          I AM NARENDAR SHARMA
        </h1>

        <h2>
          FRONTEND DEVELOPER & DESIGNER
        </h2>

        <p>
          Passionate React Developer and
          Computer Science Student.
        </p>

        <button>SEE ME</button>
        <button>HIRE ME</button>

      </div>

      <div className="hero-right">
        <img src={profile} alt="profile" />
      </div>

    </section>
  );
}

export default Hero;