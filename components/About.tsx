const About = () => (
  <section
    id="about"
    className="flex flex-col items-center justify-center h-full relative overflow-hidden pt-[35px]"
    style={{ transform: "scale(0.9)" }}
  >
    <div className="flex flex-col justify-around flex-wrap items-center max-w-[900px]">
      <h1 className="text-white font-semibold text-6xl">ABOUT ME</h1>
      <p className="tracking-[0.5em] text-transparent font-light pb-5 bg-clip-text bg-gradient-to-r from-purple-700 to-orange-500 text-xl">
        EXPLORE NOW
      </p>
      <p className="text-gray-300 text-center">
        I&apos;m a Software Engineer based in Córdoba, Argentina, with 5+ years
        of experience building and maintaining web applications. I own frontend
        architecture, integrate APIs and databases, write automated tests, and
        collaborate across product and engineering teams.
        <br />
        <br />
        I started learning in 2020 through independent study, online courses
        and hands-on projects, and I&apos;m currently taking AWS courses and
        building personal projects to get hands-on with IaC and cloud
        deployment. I use AI-assisted tools like Claude, GitHub Copilot and
        ChatGPT to speed up debugging and delivery, while reviewing, validating
        and testing everything they generate.
      </p>
    </div>
  </section>
);

export default About;
