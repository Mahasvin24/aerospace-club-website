import { Link, Navigate, useParams } from 'react-router-dom'
import { chairRows, executiveRows, findOfficer, projectLeadRows } from './teamMembers'
import type { Officer, TeamMember } from './teamMembers'
import './TeamPage.css'

function MemberPortrait({ member, loading }: { member: Officer; loading?: 'lazy' }) {
  return (
    <div className="member-portrait">
      <img
        src={`/assets/team/${member.slug}.jpeg`}
        alt=""
        loading={loading}
        style={{ objectPosition: member.imagePosition === 'top' ? 'center top' : 'center' }}
      />
    </div>
  )
}

function MemberCard({ member }: { member: Officer }) {
  return (
    <article className="member-card">
      <Link
        id={`officer-${member.slug}`}
        to={`/team/${member.slug}`}
        className="member-card__link"
        aria-label={`Read bio for ${member.name}`}
      >
        <MemberPortrait member={member} loading="lazy" />
        <h3>{member.name}</h3>
        <p>{member.role}</p>
        <p className="member-card__preview">{member.preview}</p>
        <span className="team-action">
          Read bio <span aria-hidden="true">→</span>
        </span>
      </Link>
    </article>
  )
}

function TeamSection({ title, rows }: { title: string; rows: TeamMember[][] }) {
  const occupiedRows = rows
    .map((row) => row.filter((member) => 'slug' in member))
    .filter((row) => row.length > 0)

  if (occupiedRows.length === 0) return null

  return (
    <section className="team-group">
      <h2>{title}</h2>
      <div className="team-group__rows">
        {occupiedRows.map((row, rowIndex) => (
          <div className="team-group__row" key={`${title}-${rowIndex}`}>
            {row.map((member) => <MemberCard member={member} key={member.slug} />)}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function TeamPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page team-page">
      <div className="page__inner team-page__inner">
        <header className="team-intro">
          <p className="team-intro__eyebrow">Our Team</p>
          <h1>THE PEOPLE BEHIND SB AERO.</h1>
          <p className="team-intro__subtitle">The 26-27 Team</p>
        </header>

        <div className="team-roster">
          <TeamSection title="Executive Officers" rows={executiveRows} />
          <TeamSection title="Chairs" rows={chairRows} />
          <TeamSection title="Project Leads" rows={projectLeadRows} />
        </div>
      </div>
    </main>
  )
}

export function TeamProfilePage() {
  const member = findOfficer(useParams().memberSlug)

  if (!member) return <Navigate to="/team" replace />

  return (
    <main id="main-content" tabIndex={-1} className="page team-page team-profile-page">
      <article className="team-profile" aria-labelledby="team-profile-name">
        <Link className="team-action team-profile__back" to={`/team#officer-${member.slug}`}>
          <span aria-hidden="true">←</span> Back to the team
        </Link>
        <div className="team-profile__content">
          <MemberPortrait member={member} />
          <div>
            <h1 id="team-profile-name">{member.name}</h1>
            <p className="team-profile__role">{member.role}</p>
            <p className="team-profile__bio">{member.bio}</p>
          </div>
        </div>
      </article>
    </main>
  )
}
