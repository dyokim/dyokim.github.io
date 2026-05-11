import HeroAbout from "./components/HeroAbout";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import rawData from "./data/portfolio.json";
import type { PortfolioData } from "./types/portfolio";

const portfolio = rawData as PortfolioData;

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <a href="#about" className="brand">
          {portfolio.profile.name}
        </a>
        <nav aria-label="메인 섹션 이동">
          <a href="#about">소개</a>
          <a href="#skills">기술</a>
          <a href="#projects">프로젝트</a>
          <a href="#contact">연락처</a>
        </nav>
      </header>

      <main className="content">
        <HeroAbout profile={portfolio.profile} resume={portfolio.resume} />
        <Skills skillGroups={portfolio.skillGroups} />
        <Projects projects={portfolio.projects} />
        <Contact profile={portfolio.profile} />
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {portfolio.profile.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

