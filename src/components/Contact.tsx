import type { Profile } from "../types/portfolio";

interface ContactProps {
  profile: Profile;
}

function Contact({ profile }: ContactProps) {
  return (
    <section id="contact" className="panel reveal">
      <p className="eyebrow">연락처</p>
      <h2>함께 만들고 싶은 제품이 있다면 연락 주세요</h2>
      <p className="contact-copy">
        아래 채널로 문의를 남겨주시면 24시간 이내에 답변드리겠습니다.
      </p>
      <ul className="contact-list">
        <li>
          <span>Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            {profile.githubUrl}
          </a>
        </li>
        {profile.blogUrl ? (
          <li>
            <span>Blog</span>
            <a href={profile.blogUrl} target="_blank" rel="noreferrer">
              {profile.blogUrl}
            </a>
          </li>
        ) : null}
      </ul>
    </section>
  );
}

export default Contact;

