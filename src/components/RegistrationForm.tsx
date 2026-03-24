'use client';

import React, { useState } from 'react';

import confetti from 'canvas-confetti';

const ROLES = [
  'Vibe Coder (no docs, just ✨intuition✨)',
  'Prompt Goblin (gaslighting AI into working)',
  'Frontend Wizard (CSS held together by prayers)',
  'Just Here For The Vibes (zero commits, max aura)',
  'Emotional Support Dev (talks to the code nicely)',
  'Git Conflict Survivor (I chose "accept both changes" and prayed)',
  'Stack Overflow Archaeologist (digging up 2012 answers)',
  'console.log Influencer (posting logs like it’s content)',
  'Works On My Machine Final Boss',
  'Ctrl+C Ctrl+V Engineer (innovation but faster)',
  'Deadline Dodger (will lock in tomorrow fr)',
  'Other (this wasn’t in the tutorial 💀)'
];
const MAX_MEMBERS = 4;

interface Member {
  name: string;
  role: string;
}

export default function RegistrationForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'error' | 'success' } | null>(null);
  const [followResponse, setFollowResponse] = useState<'none' | 'yes' | 'no'>('none');
  const [members, setMembers] = useState<Member[]>([{ name: '', role: ROLES[0] }]);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const starLabels = ['', 'Poor 😕', 'Below average 😐', 'Average 🙂', 'Good 😊', 'Excellent! 🔥'];

  const showToast = (message: string, type: 'error' | 'success' = 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Side bursts
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      // Center burst
      confetti({ ...defaults, particleCount: particleCount / 2, origin: { x: 0.5, y: 0.5 } });
    }, 250);
  };

  const addMember = () => {
    if (members.length < MAX_MEMBERS) {
      setMembers([...members, { name: '', role: ROLES[0] }]);
    }
  };

  const removeMember = (index: number) => {
    if (index === 0) return; // Cannot remove Team Lead
    const newMembers = [...members];
    newMembers.splice(index, 1);
    setMembers(newMembers);
  };

  const updateMember = (index: number, field: keyof Member, value: string) => {
    const newMembers = [...members];
    newMembers[index][field] = value;
    setMembers(newMembers);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (!data.phone || !data.email || !data.college || !data.teamName || !data.groupId || !data.projectIdea || !data.githubLink || !data.slidesLink) {
      showToast('Fill in all required fields, bro! 💀');
      return;
    }

    if (members.some(m => !m.name.trim())) {
      showToast('Need names for everyone on the squad! 🤝');
      return;
    }

    if (followResponse === 'none') {
      showToast('Pls tell us if you followed! 🥺');
      const el = document.getElementById('follow-section');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setLoading(true);

    // Flatten members for Sheet
    const flattenedMembers: Record<string, string | number> = {};
    members.forEach((m, i) => {
      if (i > 0) {
        flattenedMembers[`member${i + 1}_name`] = m.name;
        flattenedMembers[`member${i + 1}_role`] = m.role;
      } else {
        flattenedMembers[`lead_role`] = m.role;
      }
    });

    const payload = {
      ...data,
      name: members[0].name,
      teamSize: members.length,
      rating: rating > 0 ? `${rating}/5` : 'Not rated',
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      followedSocials: followResponse,
      ...flattenedMembers
    };

    const scriptUrl = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL;

    if (!scriptUrl || scriptUrl === 'YOUR_APPS_SCRIPT_URL') {
      console.warn('Apps Script URL not configured');
      setTimeout(() => {
        setLoading(false);
        setSubmitted(true);
        triggerConfetti();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
      return;
    }

    try {
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      setLoading(false);
      setSubmitted(true);
      triggerConfetti();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error('Submission failed:', err);
      alert('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="success-card">
        <div className="success-icon">✓</div>
        <h2>Thanks for submitting!</h2>
        <p>
          We&apos;ve saved your submission. You&apos;ll hear from us soon.<br />
          If you missed something, no worries, just re-fill and submit the form. 🚀
        </p>

        <div className="gif-container" style={{ margin: '24px 0', borderRadius: '12px', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="/memes/Johncena%20John%20GIF%20-%20Johncena%20John%20Cena%20-%20Discover%20&%20Share%20GIFs.gif" 
            alt="John Cena Celebration" 
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        <button className="another-btn" onClick={() => {
          setSubmitted(false);
          setFollowResponse('none');
        }}>
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form className="reg-form" onSubmit={handleSubmit}>
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}

      {/* Section 1: Personal Info */}
      <div className="section-label" data-num="01">Lead Contact Info</div>

      <div className="grid-2">
        <div className="field">
          <label>Phone Number <span className="req">*</span></label>
          <div className="phone-wrap">
            <span className="phone-prefix">+91</span>
            <input type="tel" name="phone" placeholder="98765 43210" required pattern="[0-9]{10}" />
          </div>
        </div>
        <div className="field">
          <label>Email Address <span className="req">*</span></label>
          <input type="email" name="email" placeholder="arjun@example.com" required suppressHydrationWarning />
        </div>
      </div>

      <div style={{ marginTop: '16px' }} className="field">
        <label>College / Organization <span className="req">*</span></label>
        <input type="text" name="college" placeholder="MIT Pune / TCS / Freelancer" required />
      </div>

      {/* Section 2: Team Info */}
      <div className="section-label" data-num="02">Team Details</div>

      <div className="grid-2">
        <div className="field">
          <label>Team Name <span className="req">*</span></label>
          <input type="text" name="teamName" placeholder="NullPointers 404" required />
        </div>
        <div className="field">
          <label>Group ID <span className="req">*</span></label>
          <input type="text" name="groupId" placeholder="GRP-XYZ-123" required />
        </div>
      </div>

      <div style={{ marginTop: '24px' }}>
        <label style={{ marginBottom: '12px' }}>Team Members ({members.length}/{MAX_MEMBERS})</label>
        {members.map((member, idx) => (
          <div key={idx} className="member-item">
            <div className="member-header">
              <span className="member-title">{idx === 0 ? 'Team Lead' : `Member ${idx + 1}`}</span>
              {idx > 0 && (
                <button type="button" className="remove-member" onClick={() => removeMember(idx)}>✕ Remove</button>
              )}
            </div>
            <div className="field">
              <input
                type="text"
                placeholder={`Name`}
                value={member.name}
                onChange={(e) => updateMember(idx, 'name', e.target.value)}
                required
              />
            </div>
            <div className="field">
              <select
                value={member.role}
                onChange={(e) => updateMember(idx, 'role', e.target.value)}
              >
                {ROLES.map(role => <option key={role} value={role}>{role}</option>)}
              </select>
            </div>
          </div>
        ))}

        {members.length < MAX_MEMBERS && (
          <button type="button" className="add-member-btn" onClick={addMember}>
            + Add Team Member
          </button>
        )}
      </div>

      {/* Section 3: Project */}
      <div className="section-label" data-num="03">Project Details</div>

      <div className="field">
        <label>Project Idea <span className="req">*</span></label>
        <textarea name="projectIdea" placeholder="Briefly describe your project — what problem does it solve, and how?" required></textarea>
      </div>

      {/* Section 4: Links */}
      <div className="section-label" data-num="04">Submission Links</div>

      <div className="field">
        <label>GitHub Repository <span className="req">*</span></label>
        <div className="url-wrap">
          <span className="url-icon">⌥</span>
          <input type="url" name="githubLink" placeholder="https://github.com/your-team/project" required />
        </div>
      </div>

      <div style={{ marginTop: '16px' }} className="field">
        <label>Google Slides / PPT Link <span className="req">*</span></label>
        <div className="url-wrap">
          <span className="url-icon">▤</span>
          <input type="url" name="slidesLink" placeholder="https://docs.google.com/presentation/..." required />
        </div>
      </div>

      {/* Section 5: Follow Check */}
      <div id="follow-section" className="section-label" data-num="05">Join the Community</div>
      <div className="follow-check-inline">
        <h3>Did you follow our Instagram and LinkedIn? <span className="req">*</span></h3>
        <div className="follow-actions">
          <button type="button" className={`follow-btn yes ${followResponse === 'yes' ? 'selected' : ''}`} onClick={() => setFollowResponse('yes')}>
            Yes, of course! 😍
          </button>
          <button type="button" className={`follow-btn no ${followResponse === 'no' ? 'selected' : ''}`} onClick={() => setFollowResponse('no')}>
            Not yet... 😅
          </button>
        </div>

        {followResponse === 'yes' && (
          <div className="meme-reveal">
            <div className="meme-box fade-up">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/memes/doubt.png" alt="Doubt Meme" className="meme-img" />
              <p className="meme-caption">[ Press X to Doubt ]</p>
            </div>
            <p className="meme-text">Seriously? Please follow us for real for event updates! 😉</p>
            <div className="social-links-minimal">
              <a href="https://www.linkedin.com/in/codingclub-gcoerc-19b242332" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/coding_club_gcoerc" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
        )}

        {followResponse === 'no' && (
          <div className="meme-reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/memes/sad.png" alt="Sad Follow Meme" className="meme-img" />
            <p className="meme-text">C&apos;mon! We have cookies (and code updates)! Please follow us... 🥺</p>
            <div className="social-links-minimal">
              <a href="https://www.linkedin.com/in/codingclub-gcoerc-19b242332" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://www.instagram.com/coding_club_gcoerc" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
        )}
      </div>

      {/* Section 6: Rating */}
      <div className="section-label" data-num="06">Rate the Event</div>

      <div className="star-field">
        <label>How would you rate your experience so far?</label>
        <div className="stars-wrap" onMouseLeave={() => setHoverRating(0)}>
          {[1, 2, 3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              className={`star-btn ${val <= (hoverRating || rating) ? 'active' : ''}`}
              onClick={() => setRating(val)}
              onMouseEnter={() => setHoverRating(val)}
            >
              ★
            </button>
          ))}
          <span className="star-label-text">{starLabels[hoverRating || rating]}</span>
        </div>
      </div>

      {/* Submit */}
      <div className="submit-wrap">
        <button type="submit" className="submit-btn" disabled={loading}>
          <div className="btn-inner">
            {loading ? (
              <>
                <span className="btn-spinner"></span>
                <span>Submitting...</span>
              </>
            ) : (
              <span>Submit Registration →</span>
            )}
          </div>
        </button>
      </div>
    </form>
  );
}
