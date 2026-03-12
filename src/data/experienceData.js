export const experienceData = [
  {
    id: 1,
    title: "NSO DATA CAMP",
    description: "Camp Project to promote knowledge and skills in the use of statistical data \nJuly 2025",
    image: process.env.PUBLIC_URL + "/assets/experience/nso-pic1.jpg",
    modalTitle: "DATA CAMP (Data Near You, driving the future with data)",
    hasModal: true,
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/experience/nso-pic1.jpg' alt='Detail image' style='width: 100%; border-radius: 10px; margin-bottom: 1rem;' />
      <h3 style='margin-top: 1rem;'>Team Collaboration</h3>
      <img src='${process.env.PUBLIC_URL}/assets/experience/nso-group.jpg' alt='Team Collaboration' style='display: block; width: 50%; max-width: 600px; margin: 0 auto 1rem; border-radius: 10px;' />
      <h3 style='margin-top: 1rem;'>Overview</h3>
      <p style='margin-bottom: 1rem;'>To promote knowledge and skills in using statistical data among university students, bringing the GD Catalog approach to enhance data fluency and research concepts (Data-Driven Decision Making), and building a strong foundation for youth, student councils, and data-centric organizations.</p>
      <h3 style='margin-top: 1rem;'>Application Period</h3>
      <p style='margin: 0.25rem 0 1rem;'><strong>June 4, 2025 – July 7, 2025</strong></p>
      <h3 style='margin-top: 1rem;'>Training Dates</h3>
      <p style='margin: 0.25rem 0 1rem;'><strong>July 18–20, 2025</strong> (3 days, 2 nights)</p>
      <h3 style='margin-top: 1rem;'>Venue</h3>
      <p style='margin: 0.25rem 0 1rem;'><strong>Centara Life Hotel, Staff Center and Convention Center, Chaeng Watthana, Bangkok</strong></p>
    `
  },
  {
    id: 2,
    title: "India Internships",
    description: "Research Internship Summer in India at Vishwakarma University\nMay 2025 - June 2025",
    image: process.env.PUBLIC_URL + "/assets/experience/india-pic1.jpg",
    hasModal: true,
    modalTitle: "India Internship - Vishwakarma University",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/experience/india-pic1.jpg' alt='Internship Image' style='width: 100%; border-radius: 10px; margin-bottom: 1rem;' />
      <h3 style='margin-top: 1rem;'>Overview</h3>
      <p style='margin-bottom: 1rem;'>Students from the Computer Engineering and Informatics program undertook a summer internship at Vishwakarma University, India to gain practical experience prior to cooperative education.</p>
      <h3 style='margin-top: 1rem;'>Program Details</h3>
      <ul style='margin-bottom: 1rem; padding-left: 1.2rem;'>
        <li><strong>Location:</strong> Vishwakarma University, India</li>
        <li><strong>Duration:</strong> April 15 – June 15, 2025</li>
        <li><strong>Supervisors:</strong> Asst. Prof. Dr. Prawit Chumchu & Prof. (Dr.) Kailas Patil</li>
      </ul>
      <h3 style='margin-top: 1rem;'>Visiting Professor</h3>
      <p style='margin-bottom: 1rem;'>Prof. (Dr.) Siddharth Jabade, President of Vishwakarma University, visited the interns to discuss objectives and provide guidance.</p>
      <h3 style='margin-top: 1rem;'>Highlights</h3>
      <div style='display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 1rem;'>
        <img src='${process.env.PUBLIC_URL}/assets/experience/india-present.jpg' alt='Presenting Project' style='flex: 1; min-width: 45%; max-width: 48%; border-radius: 10px;' />
        <img src='${process.env.PUBLIC_URL}/assets/experience/india-certificate.jpg' alt='Certificate' style='flex: 1; min-width: 45%; max-width: 48%; border-radius: 10px;' />
      </div>
      <h3 style='margin-top: 1rem;'>My Role</h3>
      <p><strong>Mr. Napattarapong Chamchoy</strong><br>do research and Project: Development of Image Restoration Tool</p>
    `
  },
  {
    id: 3,
    title: "Engineering Sports Relations",
    description: "supervisor of the stand cheer maintenance design department.\nNov 2023 - Dec 2023",
    image: process.env.PUBLIC_URL + "/assets/experience/relation.png",
    hasModal: false
  },
  {
    id: 4,
    title: "Promote knowledge for competition Cybersecurity",
    description: "Training in cyber defense skills and knowledge of cyber vulnerabilities and threats\nSep 2023",
    image: process.env.PUBLIC_URL + "/assets/experience/cyber.png",
    hasModal: false
  },
  {
    id: 5,
    title: "Project Physics Analysis",
    description: "Learn physics problem solving skills in the topic of Physics Mechanics. by university project\nMay 2023",
    image: process.env.PUBLIC_URL + "/assets/experience/physic.png",
    hasModal: false
  }
];

export const techSkillsData = [
  { category: "HTML, CSS, JS", description: "website" },
  { category: "Python, C, C++ ,Java", description: "Programming Languages" },
  { category: "Git, Figma, VS Code, Arduino, React, postman", description: "tools" },
  { category: "MySQL,Firebase,Mongodb", description: "database" }
];
