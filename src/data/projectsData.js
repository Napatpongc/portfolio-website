export const projectsData = [
  {
    id: 1,
    title: "Intern Attendance Tracking Management System",
    description: "A full stack attendance tracking system built during a cooperative internship at Bangkok Bank, featuring check-in/out, role-based permissions, and compensation reports.",
    image: process.env.PUBLIC_URL + "/assets/projects/itams/img.png",
    githubRepo: "",
    modalTitle: "Intern Attendance Tracking Management System (IATMS)",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/itams/img.png' alt='IATMS Overview' style='width: 100%; border-radius: 10px; margin-bottom: 1rem;' />
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Cooperative Internship – Bangkok Bank (Nov 2025 – Mar 2026)</h3>
      <p style='margin-bottom:1rem;'>Cooperative Internship gaining practical experience in building software, designing systems, and collaborating with team members.</p>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Project Overview</h3>
      <ul style='margin-bottom:1rem; padding-left:1.2rem; line-height:1.6;'>
        <li>Completed a full <strong>SDLC</strong> project, from requirement analysis to deployment.</li>
        <li>Developed a <strong>React</strong> and <strong>C# .NET MVC</strong> full stack application using <strong>Layered Architecture</strong>.</li>
        <li>Designed <strong>SQL Server</strong> schema for attendance records and role-based permissions.</li>
        <li>Features include check-in/check-out with GPS location, attendance history, compensation reports, user management, and holiday setup.</li>
      </ul>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Screenshots</h3>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-bottom:1rem;'>
        <div style='flex:1; min-width:45%;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/itams/iatms2.png' alt='Check-In & Check-Out Page' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Check-In & Check-Out with GPS Location</p>
        </div>
        <div style='flex:1; min-width:45%;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/itams/iatms3.png' alt='Compensation Report' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Compensation Report</p>
        </div>
      </div>
    `
  },
  {
    id: 2,
    title: "Virtual TryOn Fashion Store",
    description: "A mobile shopping app using React.js and Firebase, featuring clothing browsing, product details, a cart system, and AI Virtual TryOn previews.",
    image: process.env.PUBLIC_URL + "/assets/projects/Virtual TryOn Fashion Store/image.png",
    githubRepo: "",
    modalTitle: "Virtual TryOn Fashion Store – Mobile App (Nov 2025)",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/Virtual TryOn Fashion Store/image.png' alt='Virtual TryOn Home' style='width:40%; display:block; margin:0 auto 1rem; border-radius:10px;' />
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Project Overview</h3>
      <ul style='margin-bottom:1rem; padding-left:1.2rem; line-height:1.6;'>
        <li>Built a mobile shopping app using <strong>React.js</strong> and <strong>Firebase</strong>, featuring clothing browsing, product details, and a cart system.</li>
        <li>Integrated an <strong>AI Virtual TryOn API</strong> to generate try-on previews from a user photo and selected items.</li>
        <li>Version control managed via <strong>Git</strong>.</li>
      </ul>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>App Screenshots</h3>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-bottom:1rem;'>
        <div style='width:30%; max-width:200px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/Virtual TryOn Fashion Store/image2.png' alt='Product Detail' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Product Detail</p>
        </div>
        <div style='width:30%; max-width:200px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/Virtual TryOn Fashion Store/image4.png' alt='Virtual Try-On Upload' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Virtual Try-On Upload</p>
        </div>
        <div style='width:30%; max-width:200px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/Virtual TryOn Fashion Store/image3.png' alt='Try-On Result' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Try-On Result</p>
        </div>
      </div>
    `
  },
  {
    id: 3,
    title: "Image Restoration tool",
    description: "A tool for restoring deteriorated images using three appropriate machine learning models.",
    image: process.env.PUBLIC_URL + "/assets/projects/image-restoration/profile1.png",
    githubRepo: "https://github.com/Napatpongc/image-restoration",
    modalTitle: "Image Restoration Project",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/image-restoration/profile1.png' alt='Image Restoration' style='width: 100%; border-radius: 10px; margin-bottom: 1rem;' />
      <ul style='font-weight: 500; padding-left: 1.2rem; margin-bottom: 1.5rem;'>
        <li>This research presents a complete image restoration system integrated into a Flask-based web application.</li>
        <li>The system consists of three main modules:</li>
        <ul style='padding-left: 1.5rem; margin-top: 0.5rem;'>
          <li><strong>DEM</strong> (Degradation Evaluation Module): Automatically identifies image degradation types such as blur, noise, and low resolution.</li>
          <li><strong>ARF</strong> (Adaptive Restoration Filtering): Applies advanced models—DeblurGANv2 for deblurring, FFDNet for denoising, and EDSR for super-resolution.</li>
          <li><strong>FEM</strong> (Final Enhancement Module): Enhances color accuracy using the DWB model.</li>
        </ul>
        <li>Unlike traditional methods that require manual analysis, this system provides an automated and efficient solution.</li>
        <li>Users can upload images, have them restored automatically, and download the improved results directly through the platform.</li>
      </ul>
      <h3 style='margin-top: 2rem;'>Diagram</h3>
      <img src='${process.env.PUBLIC_URL}/assets/projects/image-restoration/picture/diagram.png' alt='System Diagram' style='width: 35%; border-radius: 10px; margin-bottom: 1.5rem;' />
      <h3 style='margin-top: 2rem;'>Results</h3>
      <img src='${process.env.PUBLIC_URL}/assets/projects/image-restoration/picture/result.jpg' alt='Restoration Result' style='width: 100%; border-radius: 10px;' />
    `
  },
  {
    id: 4,
    title: "Application Vehicle rental",
    description: "An app that allows vehicle rentals uses map data to determine the user's location.",
    image: process.env.PUBLIC_URL + "/assets/projects/mustode-bcar/picture/profile.png",
    githubRepo: "https://github.com/Napatpongc/Mustode_B_car",
    modalTitle: "Application Vehicle Rental",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/mustode-bcar/picture/picture-real.jpg' alt='Vehicle Rental Main' style='width:50%; display:block; margin:0 auto 1rem; border-radius:10px;' />
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>An application that lets users <strong>rent vehicles</strong> from others or <strong>list their own vehicles</strong> for rent.</p>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Key Features</h3>
      <ul style='margin-bottom:1rem; padding-left:1.2rem; line-height:1.4;'>
        <li><strong>Location-based Pick-up:</strong> Select a pick-up spot based on your current location.</li>
        <li><strong>Flexible Booking:</strong> Reserve vehicles for specific dates and times.</li>
        <li><strong>Secure Payments:</strong> Real-time transaction processing with full verification.</li>
        <li><strong>Account Security:</strong> Passwords encrypted end-to-end.</li>
      </ul>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Illustrations</h3>
      <div style='display:flex; flex-wrap:wrap; justify-content:center; gap:1rem;'>
        <div style='width:30%; max-height:300px; overflow:hidden; border-radius:10px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/mustode-bcar/picture/pic3.png' alt='Pick-up Location Screen' style='width:100%; height:100%; object-fit:contain;' />
        </div>
        <div style='width:30%; max-height:300px; overflow:hidden; border-radius:10px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/mustode-bcar/picture/pic4.png' alt='Payment Screen' style='width:100%; height:100%; object-fit:contain;' />
        </div>
      </div>
    `
  },
  {
    id: 5,
    title: "Smart Plant Care Project",
    description: "Smart IOT project takes care of plant growth. It uses cameras to predict leaf diseases and can provide fertilizers, medicines and water via wireless network.",
    image: process.env.PUBLIC_URL + "/assets/projects/iot-cannabit/picture/picture.jpg",
    githubRepo: "https://github.com/Napatpongc/tree-care-system",
    modalTitle: "Smart Plant Care Project",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/iot-cannabit/picture/picture.jpg' alt='Smart Plant Care Main' style='width:50%; display:block; margin:0 auto 1rem; border-radius:10px;' />
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>An intelligent IoT-based system designed to monitor and care for plants, ensuring healthy growth through automated environmental sensing and action.</p>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Key Features</h3>
      <ul style='margin-bottom:1rem; padding-left:1.2rem; line-height:1.5;'>
        <li>Detect plant leaf diseases using a camera and machine learning model</li>
        <li>Display real-time sensor data on a dashboard with port forwarding support</li>
        <li>Measure soil temperature and nutrient levels with dedicated sensors</li>
        <li>Automate watering, fertilization, and pesticide spraying</li>
        <li>Implemented solo using GNS3 for network simulation</li>
      </ul>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Sample Images</h3>
      <div style='display:flex; justify-content:center; gap:1rem; flex-wrap:wrap;'>
        <img src='${process.env.PUBLIC_URL}/assets/projects/iot-cannabit/picture/2.jpg' alt='Leaf disease detection' style='width:30%; max-width:150px; border-radius:10px;' />
        <img src='${process.env.PUBLIC_URL}/assets/projects/iot-cannabit/picture/3.jpg' alt='Automated watering and fertilization' style='width:30%; max-width:150px; border-radius:10px;' />
      </div>
    `
  },
  {
    id: 6,
    title: "Cancer classification",
    description: "This project is about analyzing data on characteristics of cancer cell types and performing visualizations.",
    image: process.env.PUBLIC_URL + "/assets/projects/cancer/picture/picture.png",
    githubRepo: "https://github.com/Napatpongc/Cancer-Classification",
    modalTitle: "Cancer Classification Project",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/cancer/picture/main-image.png' alt='Cancer Classification Main' style='display: block; width: 80%; max-width: 500px; margin: 0 auto 1rem; border-radius: 10px;' />
      <h3 style='margin-top:0; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>This project predicts cancer cell types using a dataset of cell features. We performed data cleaning and exploratory visualization to uncover distinguishing characteristics among different cell classes. Those insights were then used to train machine learning models, and model performance was evaluated and visualized via a confusion matrix.</p>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;'>
        <div style='flex:1; min-width:45%;'>
          <h3 style='margin-bottom:0.5rem;'>Dataset Visualization</h3>
          <img src='${process.env.PUBLIC_URL}/assets/projects/cancer/picture/dataset.png' alt='Cancer cell dataset visualization' style='width:100%; border-radius:10px;' />
        </div>
        <div style='flex:1; min-width:45%;'>
          <h3 style='margin-bottom:0.5rem;'>SVM Confusion Matrix</h3>
          <img src='${process.env.PUBLIC_URL}/assets/projects/cancer/picture/confusion-matrix-svm.png' alt='SVM confusion matrix' style='width:100%; border-radius:10px;' />
        </div>
      </div>
    `
  },
  {
    id: 7,
    title: "Human detection",
    description: "The device detects humans using a camera and then uses AI to analyze and send alerts to mobile phones.",
    image: process.env.PUBLIC_URL + "/assets/projects/human-detection/picture/group.jpg",
    githubRepo: "https://github.com/Napatpongc/human-detection",
    modalTitle: "Human Detection Project",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/human-detection/picture/device-overview.jpg' alt='Device Overview' style='display: block; width: 80%; max-width: 400px; margin: 0 auto 1rem; border-radius: 10px;' />
      <h3 style='margin-top:0; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>This project presents a device that can detect human presence and send real-time alerts via LINE. It works both day and night: at night, when a human is detected by the AI model, the system automatically turns on a 10 W light, captures an image, and pushes a notification through LINE immediately.</p>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Development Process</h3>
      <ul style='margin-bottom:1.5rem; padding-left:1.2rem;'>
        <li>PCB design and layout</li>
        <li>Procurement and soldering of electronic components</li>
        <li>Wiring tests and hardware integration</li>
        <li>Firmware development using MQTT protocol</li>
        <li>AI-based human detection with YOLO on images (Cira Core framework)</li>
        <li>MCU: ESP32 & ESP32-CAM</li>
      </ul>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Key Visuals</h3>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-bottom:1rem;'>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/human-detection/picture/device-internals.jpg' alt='Internal device view' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Internal view of the ESP32-CAM module and PCB showing sensor placement and wiring.</p>
        </div>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/human-detection/picture/line-notification.jpg' alt='LINE notification screenshot' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Screenshot of the LINE alert received when the device detects a human.</p>
        </div>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/human-detection/picture/ai-detection-result.jpg' alt='AI detection result' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Output from the YOLO AI model with Cira Core framework.</p>
        </div>
      </div>
    `
  },
  {
    id: 8,
    title: "measure CPU executiontime",
    description: "GUI window that tests and measures the performance of your computer and compares it with other computer.",
    image: process.env.PUBLIC_URL + "/assets/projects/measure-execution-time/picture/picture.png",
    githubRepo: "https://github.com/Napatpongc/measure_execution_time",
    modalTitle: "Measure CPU Execution Time",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/measure-execution-time/picture/gui-screenshot.png' alt='Java GUI Screenshot' style='display:block; width:80%; max-width:500px; margin:0 auto 1rem; border-radius:10px;' />
      <h3 style='margin-top:0; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>This project measures computer performance by timing the execution of a predefined instruction set. It records start and end timestamps with nanosecond precision. Developed in Java and presented via a GUI interface.</p>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-bottom:1rem;'>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/measure-execution-time/picture/result-chart.png' alt='Execution Time Results Chart' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
        </div>
      </div>
    `
  },
  {
    id: 9,
    title: "Calculate geometry & math practice",
    description: "GUI window calculates the area or volume of geometric shapes and can practice math.",
    image: process.env.PUBLIC_URL + "/assets/projects/caculate-geometry&math-practice/picture/picture.png",
    githubRepo: "https://github.com/Napatpongc/project-calculate-geometry-and-math-",
    modalTitle: "Geometry & Math Practice",
    modalContent: `
      <img src='${process.env.PUBLIC_URL}/assets/projects/caculate-geometry&math-practice/picture/main-image.png' alt='Geometry & Math Practice Main' style='display:block; width:80%; max-width:500px; margin:0 auto 1rem; border-radius:10px;' />
      <h3 style='margin-top:0; margin-bottom:0.5rem;'>Project Overview</h3>
      <p style='margin-bottom:1rem;'>This application calculates the area or volume of geometric shapes and offers two practice modes: <strong>Mode 1:</strong> Generate endless math problems for the user to answer. <strong>Mode 2:</strong> Earn points by correctly answering a user-selected number of questions. Built in Java and presented via a GUI interface.</p>
      <h3 style='margin-top:1rem; margin-bottom:0.5rem;'>Visual Demonstrations</h3>
      <div style='display:flex; flex-wrap:wrap; gap:1rem; justify-content:center; margin-bottom:1rem;'>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/caculate-geometry&math-practice/picture/mode1.png' alt='Problem Generation Mode' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>Volume Calculation Mode</p>
        </div>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/caculate-geometry&math-practice/picture/mode2.png' alt='Points Collection Mode' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>math practice mode 1</p>
        </div>
        <div style='flex:1; min-width:200px; max-width:250px;'>
          <img src='${process.env.PUBLIC_URL}/assets/projects/caculate-geometry&math-practice/picture/gui-overview.png' alt='Java GUI Interface' style='width:100%; border-radius:10px; margin-bottom:0.5rem;' />
          <p style='text-align:center; font-size:0.9rem; margin:0;'>math practice mode 2</p>
        </div>
      </div>
    `
  }
];
