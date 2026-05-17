function App() {
  const skills = ["Python", "Machine Learning", "Data Analytics", "SQL", "HTML", "CSS", "JavaScript", "React", "Java", "OOP", "DSA C++", "Docker", "Kubernetes"];

  const projects = [
    {
      title: "DevOps Kubernetes Deployment",
      desc: "Containerized and deployed a PHP-MySQL web application using Docker, Kubernetes, Minikube, HPA, and PVC."
    },
    {
      title: "Disease Prediction System",
      desc: "AI-powered healthcare prediction system using data analysis and machine learning concepts."
    },
    {
      title: "Gemini YouTube Summarizer",
      desc: "AI-based YouTube summarizer project built during Build with AI bootcamp."
    }
  ];

  return (
    <div className="bg-slate-950 text-white">
      <nav className="fixed top-0 w-full bg-slate-950/90 backdrop-blur border-b border-cyan-500/20 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-cyan-400">Maryam Yaqoob</h1>
          <div className="hidden md:flex gap-6 text-sm">
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-slate-950 via-purple-950 to-cyan-950">
        <div className="max-w-4xl text-center">
          <p className="text-cyan-400 font-semibold mb-4">BS Artificial Intelligence Student</p>
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6">
            Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">Maryam Yaqoob</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            AI/ML Enthusiast, Data Analytics Intern, and Web Development Learner passionate about building intelligent and impactful technology.
          </p>

        </div>
      </section>

      <section id="about" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-cyan-400 mb-6">About Me</h2>
          <p className="text-gray-300 leading-8 text-lg">
            I am a motivated BS Artificial Intelligence student at COMSATS University Islamabad with interest in AI, Machine Learning, Data Analytics, Web Development, and Cloud Technologies. I have participated in coding competitions, AI bootcamps, volunteer initiatives, and technology workshops.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 bg-slate-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-cyan-400 mb-10">Experience</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800 border border-cyan-500/20">
              <h3 className="text-2xl font-bold">Data Analytics Intern</h3>
              <p className="text-cyan-400 mt-1">KPMG & Fluxxion.dev</p>
              <p className="text-gray-300 mt-4">Worked on exploratory data analysis, dashboards, visualization, and business insights.</p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-800 border border-purple-500/20">
              <h3 className="text-2xl font-bold">AI/ML Research Co-Lead</h3>
              <p className="text-purple-400 mt-1">Research Circle Society, COMSATS</p>
              <p className="text-gray-300 mt-4">Contributing to AI/ML learning, research discussions, and student engagement.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-cyan-400 mb-10">Skills</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div key={skill} className="p-4 rounded-xl bg-gradient-to-r from-slate-800 to-slate-900 border border-cyan-500/20 text-center hover:scale-105 transition">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 px-6 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-cyan-400 mb-10">Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div key={project.title} className="p-6 rounded-2xl bg-slate-800 border border-purple-500/20 hover:scale-105 transition">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-300">{project.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-cyan-400 mb-8">Certifications & Achievements</h2>
          <ul className="space-y-4 text-gray-300 text-lg">
            <li>• Google AI Essentials – Coursera</li>
            <li>• Foundations of Data Science – Coursera</li>
            <li>• Generative AI for Leaders – Coursera</li>
            <li>• Python Zero to Hero – Devtown, Microsoft & Google</li>
            <li>• AI Innovators Coding Competition – 2nd Position</li>
            <li>• Build With AI: Gemini-Powered YouTube Summarizer</li>
          </ul>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-gradient-to-r from-cyan-950 to-purple-950 text-center">
        <h2 className="text-4xl font-bold mb-6">Let’s Connect</h2>
        <p className="text-gray-300 mb-8">Open to AI, Data Analytics, Web Development, and Cloud-native project opportunities.</p>
        <p className="text-cyan-300 mb-6">maryamyaqub616@gmail.com</p>
        <div className="flex justify-center gap-4">
          <a href="https://github.com/Maryam-Yaqoob" target="_blank" className="px-6 py-3 bg-slate-800 rounded-full hover:bg-slate-700">GitHub</a>
          <a href="https://www.linkedin.com/in/maryam-yaqoob-2b08282b9/" target="_blank" className="px-6 py-3 bg-blue-600 rounded-full hover:bg-blue-700">LinkedIn</a>
        </div>
      </section>

      <footer className="py-6 text-center bg-black text-gray-400">
        © 2026 Maryam Yaqoob. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
