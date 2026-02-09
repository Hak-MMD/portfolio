import avatar from "../assets/avatar.jpg";

const AboutMe = () => {
  return (
    <section>
      <h2>About Me</h2>
      <img
        src={avatar}
        alt="Mykhaylo Maslyuk"
        width="223"
        height="223"
        style={{
          float: "left",
          marginRight: "20px",
          marginBottom: "0px",
          borderRadius: "25px",
          border: "2px solid white",
          boxShadow:
            "rgba(14, 30, 37, 0.12) 0px 2px 4px 0px, rgba(14, 30, 37, 0.32) 0px 2px 16px 0px;",
        }}
      ></img>
      <p style={{ fontSize: "18px", marginTop: "40px" }}>
        Hi, I'm Mykhailo Maslyuk, a passionate 19-year-old full-stack developer
        specializing in MERN (MongoDB, Express.js, React, Node.js) stack
        development. With over 5 years of hands-on experience, I've been
        building web applications that leverage the power of modern
        technologies. Currently based in Toronto, Canada.
      </p>
    </section>
  );
};

export default AboutMe;
