import "./Home.css";
import Navbar from "../Navbar/Navbar";
function Home() {
  return (
    <>
      {/* Home Image Section */}
      <div className="page">
        
        <img src="https://img.freepik.com/free-vector/flat-design-medical-clinic-landing-page_23-2149641427.jpg"/>
      </div>

      {/* About Section */}
      <div className="about">
        <h2>About Medicare Clinic</h2>
        <p>
          Medicare Clinic provides quality healthcare with experienced doctors,
          modern facilities, and patient-friendly services. We are available
          24/7 to care for your health.
        </p>
      </div>

      {/* Doctors Section */}
      <section className="doctors-section">
        <h2>Doctors & Departments</h2>
        <div className="doctors">
          <div className="doctor-card">
            <h3>Dr. Anil</h3>
            <p>General Physician</p>
          </div>
          <div className="doctor-card">
            <h3>Dr. Divya</h3>
            <p>Pediatrician</p>
          </div>
          <div className="doctor-card">
            <h3>Dr. Ajith</h3>
            <p>Cardiologist</p>
          </div>
        </div>
      </section>

      {/* Health Tips Section */}
      <div className="tips">
        <h2>Health Tips</h2>
        <ul>
          <li>Drink at least 8 glasses of water daily</li>
          <li>Exercise for 30 minutes every day</li>
          <li>Eat fresh fruits and vegetables</li>
          <li>Get enough sleep (7–8 hours)</li>
        </ul>
      </div>
    </>
  );
}

export default Home;
