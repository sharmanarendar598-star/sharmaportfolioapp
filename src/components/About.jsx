import profile from "../assets/profile.jpg";

function About() {
  return (
    <section id="about" className="about">

      <img src={profile} alt="" />

      <div>

        <h1>NARENDAR SHARMA</h1>

        <div className="box">
          React Development
        </div>

        <div className="box">
          Java Programming
        </div>

        <div className="box">
          Python Development
        </div>

        <div className="box">
          Data Structures
        </div>

        <div className="box">
          UI/UX Design
        </div>

      </div>

    </section>
  );
}

export default About;