function About() {
  return (
    <div className="content-page">

      <section className="page-heading">
        <p className="small-heading">GET TO KNOW US</p>
        <h1>About SkyCast</h1>

        <p>
          SkyCast is a simple weather application that helps users
          check current weather information in different cities
          around the world.
        </p>
      </section>

      <section className="about-section">
        <h2>About This Project</h2>

        <p>
          This application was developed using React. It retrieves
          live weather information through the OpenWeatherMap API.
          Users can select different cities, view their weather
          conditions, and switch between Celsius and Fahrenheit.
          The application also saves the selected temperature
          preference using browser Local Storage.
        </p>
      </section>

      <section className="about-section">
        <h2>Technologies Used</h2>

        <div className="technology-grid">

          <div className="technology-card">
            <h3>React</h3>
            <p>
              Used to create reusable components and manage
              application data.
            </p>
          </div>

          <div className="technology-card">
            <h3>Vite</h3>
            <p>
              Used to create and run the React development project.
            </p>
          </div>

          <div className="technology-card">
            <h3>React Router</h3>
            <p>
              Used to navigate between Home, About, and Contact pages.
            </p>
          </div>

          <div className="technology-card">
            <h3>OpenWeatherMap API</h3>
            <p>
              Used to retrieve current temperature, humidity,
              and weather conditions.
            </p>
          </div>

          <div className="technology-card">
            <h3>JavaScript</h3>
            <p>
              Used to handle application logic and asynchronous
              API requests.
            </p>
          </div>

          <div className="technology-card">
            <h3>Local Storage</h3>
            <p>
              Used to save the user's preferred temperature unit.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default About;
