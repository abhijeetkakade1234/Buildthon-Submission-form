import Script from 'next/script';
import RegistrationForm from '@/components/RegistrationForm';

export default function Home() {
  return (
    <div className="wrapper">
      <div className="blob2"></div>
      
      <div className="header">
        <h1>
          Buildthon<br />
          Submission
        </h1>
      </div>

      <div className="card">
        <RegistrationForm />
        <Script src="https://tenor.com/embed.js" strategy="afterInteractive" />
      </div>

      <footer className="footer">
        <p>Connect with <strong>Coding Club GCOERC</strong></p>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/codingclub-gcoerc-19b242332" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/coding_club_gcoerc" target="_blank" rel="noopener noreferrer" className="social-btn instagram">
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
