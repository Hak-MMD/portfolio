import avatar from "../assets/avatar.jpg";

const AboutMe = () => {
  return (
    <section className="about-section">
      <h2>About Me</h2>

      <div className="about-content">
        <img src={avatar} alt="Mykhaylo Maslyuk" className="about-avatar" />

        <p>
          Hi, I'm Mykhaylo Maslyuk, a passionate 19-year-old full-stack
          developer specializing in MERN (MongoDB, Express.js, React, Node.js)
          stack development. With over 5 years of hands-on experience, I've been
          building web applications that leverage the power of modern
          technologies. Currently based in Toronto, Canada.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
