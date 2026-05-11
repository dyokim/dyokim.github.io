import type { Profile, Resume } from "../types/portfolio";

interface HeroAboutProps {
  profile: Profile;
  resume: Resume;
}

function HeroAbout({ profile, resume }: HeroAboutProps) {
  return (
    <section id="about" className="panel hero reveal">
      <p className="eyebrow">소개</p>
      <h1>
        {profile.name}
        <span>{profile.role}</span>
      </h1>
      <p className="hero-intro">{profile.intro}</p>
      <div className="hero-meta">
        <span>{profile.location}</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </div>
      <div className="hero-actions">
        <a className="button primary" href={resume.fileUrl} download>
          {resume.label}
        </a>
        <a
          className="button ghost"
          href={profile.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        {profile.blogUrl ? (
          <a className="button ghost" href={profile.blogUrl} target="_blank" rel="noreferrer">
            Blog
          </a>
        ) : null}
      </div>
    </section>
  );
}

export default HeroAbout;

