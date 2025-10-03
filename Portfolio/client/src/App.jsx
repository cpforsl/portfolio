import React from 'react';
import { fetchProfile, patchSummary, patchTechnicalSkills, patchProjects, addProject, deleteProject, patchExperience, patchEducation, patchAdditionalInfo, setToken } from './api.js';
import SkipLink from './components/SkipLink.jsx';
import Header from './components/Header.jsx';
import Nav from './components/Nav.jsx';
import Section from './components/Section.jsx';
import SkillBadge from './components/SkillBadge.jsx';
import Footer from './components/Footer.jsx';
import LoginModal from './components/LoginModal.jsx';
import EditableText from './components/EditableText.jsx';

export default function App() {
  const [profile, setProfile] = React.useState(null);
  const [error, setError] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [showLogin, setShowLogin] = React.useState(false);
  const [authed, setAuthed] = React.useState(false);

  React.useEffect(() => {
    fetchProfile()
      .then((data) => setProfile(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  function refresh(doc) { setProfile(doc); }

  if (loading) return <p role="status" className="loading">Loading…</p>;
  if (error) return <p role="alert">{error}</p>;
  if (!profile) return <p role="alert">No profile found.</p>;

  return (
    <div className="container">
      <SkipLink />
      <Header
        name={profile.name}
        preferredName={profile.preferredName}
        location={profile.location}
        phone={profile.phone}
        email={profile.email}
        github={profile.github}
      />
      <Nav
        onLoginClick={() => setShowLogin(true)}
        isAuthed={authed}
        onLogout={() => { setToken(''); setAuthed(false); }}
      />

      <main id="main">
        <Section id="summary" title="Professional Summary">
          <EditableText
            value={profile.summary}
            label="summary"
            multiline
            disabled={!authed}
            onSave={!authed ? null : async (text) => {
              const doc = await patchSummary(text);
              refresh(doc);
            }}
          />
        </Section>

        <Section id="skills" title="Technical Skills">
          <div className="skills-grid">
            {profile.technicalSkills?.languagesFrameworks?.length && (
              <div>
                <h3>Languages & Frameworks</h3>
                <div className="badges">
                  {profile.technicalSkills.languagesFrameworks.map((s, i) => (
                    <SkillBadge key={s + i} label={s} />
                  ))}
                </div>
              </div>
            )}
            {profile.technicalSkills?.databases?.length && (
              <div>
                <h3>Databases</h3>
                <div className="badges">
                  {profile.technicalSkills.databases.map((s, i) => (
                    <SkillBadge key={s + i} label={s} />
                  ))}
                </div>
              </div>
            )}
            {profile.technicalSkills?.tools?.length && (
              <div>
                <h3>Tools & Platforms</h3>
                <div className="badges">
                  {profile.technicalSkills.tools.map((s, i) => (
                    <SkillBadge key={s + i} label={s} />
                  ))}
                </div>
              </div>
            )}
            {profile.technicalSkills?.other?.length && (
              <div>
                <h3>Other</h3>
                <div className="badges">
                  {profile.technicalSkills.other.map((s, i) => (
                    <SkillBadge key={s + i} label={s} />
                  ))}
                </div>
              </div>
            )}
            {authed && (
              <div>
                <button onClick={async () => {
                  const payload = {
                    languagesFrameworks: prompt('Comma-separated Languages & Frameworks', profile.technicalSkills.languagesFrameworks.join(', '))?.split(',').map(s=>s.trim()).filter(Boolean),
                    databases: prompt('Comma-separated Databases', profile.technicalSkills.databases.join(', '))?.split(',').map(s=>s.trim()).filter(Boolean),
                    tools: prompt('Comma-separated Tools', profile.technicalSkills.tools.join(', '))?.split(',').map(s=>s.trim()).filter(Boolean),
                    other: prompt('Comma-separated Other', profile.technicalSkills.other.join(', '))?.split(',').map(s=>s.trim()).filter(Boolean)
                  };
                  const doc = await patchTechnicalSkills(payload);
                  refresh(doc);
                }}>Edit Skills</button>
              </div>
            )}
          </div>
        </Section>

        <Section id="projects" title="Capstone Projects — HyperionDev Web Development">
          <div className="grid">
            {profile.projects?.map((p, idx) => (
              <article key={p.title + idx} className="card">
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h3>{p.title}</h3>
                  {authed && (
                    <span>
                      <button onClick={async () => {
                        const title = prompt('Title', p.title) || p.title;
                        const description = prompt('Description', p.description || '') || p.description;
                        const tech = prompt('Tech (comma-separated)', (p.tech||[]).join(', '))?.split(',').map(s=>s.trim()).filter(Boolean) || p.tech;
                        const doc = await patchProjects(idx, { title, description, tech });
                        refresh(doc);
                      }}>Edit</button>
                      <button onClick={async () => {
                        if (confirm('Delete this project?')) {
                          const doc = await deleteProject(idx);
                          refresh(doc);
                        }
                      }}>Delete</button>
                    </span>
                  )}
                </header>
                {p.description && <p>{p.description}</p>}
                {p.tech?.length ? (
                  <ul className="tags" aria-label="Technologies">
                    {p.tech.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          {authed && (
            <p>
              <button onClick={async () => {
                const title = prompt('New project title');
                if (!title) return;
                const description = prompt('Description') || '';
                const tech = (prompt('Tech (comma-separated)')||'').split(',').map(s=>s.trim()).filter(Boolean);
                const doc = await addProject({ title, description, tech });
                refresh(doc);
              }}>Add Project</button>
            </p>
          )}
        </Section>

        <Section id="education" title="Education & Certifications">
          <ul>
            {profile.education?.map((e, idx) => (
              <li key={idx}>
                <strong>{e.title}</strong>
                {e.org ? ` — ${e.org}` : ''}
                {e.year ? ` (${e.year})` : ''}
                {authed && (
                  <button style={{ marginLeft: '.5rem' }} onClick={async () => {
                    const title = prompt('Title', e.title) || e.title;
                    const org = prompt('Organisation', e.org || '') || e.org;
                    const year = prompt('Year', e.year || '') || e.year;
                    const doc = await patchEducation(idx, { title, org, year });
                    refresh(doc);
                  }}>Edit</button>
                )}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" title="Professional Experience">
          {profile.experience?.map((x, i) => (
            <article className="exp-item" key={i}>
              <header>
                <h3>{x.role}</h3>
                <p className="muted">{x.company}{x.location ? `, ${x.location}` : ''} • {x.period}</p>
              </header>
              {x.bullets?.length ? (
                <ul>
                  {x.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              ) : null}
              {authed && (
                <button onClick={async () => {
                  const role = prompt('Role', x.role) || x.role;
                  const company = prompt('Company', x.company || '') || x.company;
                  const location = prompt('Location', x.location || '') || x.location;
                  const period = prompt('Period', x.period || '') || x.period;
                  const bullets = (prompt('Bullets (semicolon-separated)', (x.bullets||[]).join('; '))||'').split(';').map(s=>s.trim()).filter(Boolean);
                  const doc = await patchExperience(i, { role, company, location, period, bullets });
                  refresh(doc);
                }}>Edit</button>
              )}
            </article>
          ))}
        </Section>

        <Section id="additional" title="Additional Information">
          <ul>
            {profile.additionalInfo?.map((a, i) => <li key={i}>{a}</li>)}
          </ul>
          {authed && (
            <button onClick={async () => {
              const list = (prompt('Replace entire list (semicolon-separated)', (profile.additionalInfo||[]).join('; '))||'').split(';').map(s=>s.trim()).filter(Boolean);
              const doc = await patchAdditionalInfo(list);
              refresh(doc);
            }}>Edit Additional Info</button>
          )}
        </Section>
      </main>

      <Footer />

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} onSuccess={() => { setShowLogin(false); setAuthed(true); }} />
      )}
    </div>
  );
}
