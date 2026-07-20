import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css';

function App() {
  const studentName = 'Kandarp Vyas';
  const skillList = [
    { title: 'Programming', items: ['Python', 'JavaScript', 'C', 'SQL'] },
    { title: 'Frontend', items: ['HTML', 'CSS', 'React'] },
    { title: 'Backend', items: ['Node.js', 'FastAPI'] },
    { title: 'AI & ML', items: ['Machine Learning', 'Data Analysis', 'Pandas', 'NumPy'] },
    { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'] }
  ];

  const projects = [
    {
      title: 'AI-Powered SaaS Platform',
      description:
        'An AI-powered SaaS application that helps users automate tasks using AI, secure authentication, dashboards, and cloud deployment.',
      tech: ['React', 'Node.js', 'FastAPI', 'Python', 'MongoDB'],
      github: 'https://github.com',
      demo: '#'
    },
    {
      title: 'Local Business AI Assistant',
      description:
        'An AI assistant that helps local businesses answer customer queries, automate bookings, recommend products, and improve customer engagement.',
      tech: ['React', 'Node.js', 'FastAPI', 'OpenAI API', 'MongoDB'],
      github: 'https://github.com',
      demo: '#'
    },
    {
      title: 'Finance Tracker',
      description:
        'A web application for tracking expenses, visualizing spending habits, and managing personal finances with interactive charts.',
      tech: ['Python', 'Streamlit'],
      github: 'https://github.com',
      demo: '#'
    },
    {
      title: 'CHARUSAT Research Paper Analyzer',
      description:
        'A web application that organizes research papers and uses AI to summarize, search, and analyze research efficiently.',
      tech: ['React', 'FastAPI', 'Python', 'Node.js'],
      github: 'https://github.com',
      demo: '#'
    }
  ];

  return (
    <div className="portfolio-page">
      <Header name={studentName} />
      <main className="main-content">
        <Hero name={studentName} />
        <About />
        <Skills skillList={skillList} />
        <Projects projects={projects} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
