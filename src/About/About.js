// function About() {
//   return(
//     <>
//     <p>Medicare Clinic provides quality healthcare with experienced doctors,
//           modern facilities, and patient-friendly services. We are available
//           24/7 to care for your health.</p></>
//   )
// }

// export default About; 



// function About() {
//   return (
//     <>
//       <img 
//         src="https://media.gettyimages.com/id/1460099849/photo/woman-in-the-hospital.jpg?s=612x612&w=gi&k=20&c=vLCEonT_VvKEy2ZfjjR722GgWmcmWWDJUjF-SR3UxXw=" 
//         alt="Clinic" 
//       />
//       <h1>About Medicare clinic</h1>
//       <p>
//         Medicare Clinic provides quality healthcare with experienced doctors,
//         modern facilities, and patient-friendly services. We are available
//         24/7 to care for your health.
//       </p>
//       <p>Our clinic operates 24/7 to ensure you receive timely care whenever you
//         need it. From general checkups to specialized treatments, we focus on
//         accurate diagnosis and compassionate service.
        
        
//         </p>
//     </>
//   );
// }

// export default About;

import "./About.css";

function About() {
  return (
    <div className="about-container">
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDfAxxmJr0efIxcLZwTnbef97iIcYfL0XQOg&s" 
        alt="Clinic"
      />

      <h2>About Medicare Clinic</h2>

      <p>
        Medicare Clinic is dedicated to providing high-quality healthcare with
        a team of experienced doctors, modern medical equipment, and a
        patient-friendly environment. We aim to deliver reliable and affordable
        health services for individuals and families.
      </p>

      <p>
        Our clinic operates 24/7 to ensure you receive timely care whenever you
        need it. From general checkups to specialized treatments, we focus on
        accurate diagnosis and compassionate service.
      </p>

      <h3>Why Choose Us?</h3>
      <ul>
        <li>24/7 emergency and outpatient care</li>
        <li>Experienced and certified doctors</li>
        <li>Modern medical equipment</li>
        <li>Quick diagnosis and effective treatment</li>
        <li>Friendly and supportive staff</li>
      </ul>
    </div>
  );
}

export default About;
