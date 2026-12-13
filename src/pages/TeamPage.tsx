import './TeamPage.css'

interface TeamMember {
  name: string
  role: string
  bio?: string
  image?: string
  imagePosition?: 'center' | 'top'
}

const executiveRows: TeamMember[][] = [
  [
    {
      name: 'Tony Ruelas',
      role: 'President',
      bio: 'Tony is a fourth-year double major in physics and computer engineering with an emphasis on controls and vision. He founded Santa Barbara Aeronautics to build an organization focused on creating innovative unmanned systems. In his free time, he enjoys DJing and photography.',
      image: '/assets/team/tony-ruelas.jpeg',
    },
    {
      name: 'Yael Carranza',
      role: 'Vice President',
      bio: 'Yael is a fourth-year electrical engineering major with experience in Linux driver configuration, infrared sensing, robotics, and haptic devices. He works at a thermal imaging and automotive electronics company in Goleta, is building a startup, and has been involved with several multicultural organizations on campus. In his free time, he makes music and enjoys hiking, working out, and reading.',
      image: '/assets/team/yael-carranza.jpeg',
      imagePosition: 'top',
    },
  ],
  [
    {
      name: 'Grace Holtzclaw',
      role: 'Technology Director',
      bio: 'Grace is a third-year computer engineering major at UCSB with interests in embedded firmware, avionics, CAD modeling, and robotics. Outside of SB Aero, she conducts hydrology sensor research on campus, leads a local youth coding outreach program, and is working toward her private pilot’s license. She spends her free time rock climbing, hiking, and learning guitar.',
      image: '/assets/team/grace-holtzclaw.jpeg',
    },
    {
      name: 'Luis Martinez',
      role: 'Financial Director',
      bio: 'Luis is a fourth-year economics major pursuing a Technology Management (TMP) certificate. He is interested in technology and STEM and hopes to build a career on the business side of those fields. Outside of school, he enjoys fitness, sports, and trying new places to eat.',
      image: '/assets/team/luis-martinez.jpeg',
    },
    {
      name: 'Amy McGraw',
      role: 'Administrative Director',
      bio: 'Amy is an English major who transferred to UCSB as a junior after four years at her local community college. She spent two and a half years studying computer science, focusing on C++ programming, before switching to English. She also took several automotive technology courses before earning her associate degree. Outside of school and SB Aero, she enjoys sewing, crocheting, and singing.',
      image: '/assets/team/amy-mcgraw.jpeg',
    },
  ],
]

const chairRows: TeamMember[][] = [
  [
    {
      name: 'Ana Shrivastava',
      role: 'Creative Media & Design Chair',
      bio: 'Ana is an aspiring copyright and intellectual property lawyer who loves being involved in her community. She has spent much of her life learning to draw and paint and leads social media and advertising for SB Aero. She always carries an evil eye with her.',
      image: '/assets/team/ana-shrivastava.jpeg',
    },
    {
      name: 'Vacant',
      role: 'Business Chair',
    },
  ],
]

const projectLeadRows: TeamMember[][] = [
  [
    {
      name: 'Luis (Tony) Mendoza',
      role: 'Skyscout System Integration Lead',
      bio: 'Tony is a fourth-year computer science major with a minor in physics and an interest in space systems integration. His experience includes hardware–software integration, optical testing and test station development, and scientific programming. He enjoys listening to music, spending time with friends, and watching trivia videos on YouTube.',
      image: '/assets/team/luis-tony-mendoza.jpeg',
    },
    {
      name: 'Parker Johnston',
      role: 'Research & Development PCB Design Lead',
      bio: 'Parker is an electrical engineering major at UCSB interested in semiconductors and photonics. He plans to attend graduate school, works with the Schow Group, and will soon join the campus Protofab. At SB Aero, he develops hardware for Skyscout and researches fiber-optic technologies. Outside the lab, he plays volleyball indoors and on the beach.',
      image: '/assets/team/parker-johnston.jpeg',
    },
  ],
  [
    {
      name: 'Isaac Perez-Aguineca',
      role: 'Condor Project Lead',
      bio: 'Isaac is a UCSB student and researcher studying mechanical engineering and physics. His interest in aerial and autonomous systems led him to spearhead development of SB Aero’s long-range drone for documenting California’s coastal marine life. His long-term goal is to become an astronaut.',
      image: '/assets/team/isaac-perez-aguineca.jpeg',
      imagePosition: 'top',
    },
    {
      name: 'Jacob Ismael',
      role: 'Research & Development Firmware Lead',
      bio: 'Jacob is a fourth-year computer engineering major with experience developing flight controls for drones and rocketry. He is active in Santa Barbara’s embedded avionics development groups and is developing in-house flight computer and electronic speed controller stacks for SB Aero’s drones. In his free time, he enjoys spending time with friends, watching the Niners, and cooking new meals.',
      image: '/assets/team/jacob-ismael.jpeg',
      imagePosition: 'top',
    },
  ],
]

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="member-card">
      <div
        className={`member-card__portrait${member.image ? '' : ' member-card__portrait--placeholder'}`}
        role={member.image ? undefined : 'img'}
        aria-label={member.image ? undefined : `Portrait unavailable for ${member.name}`}
      >
        {member.image ? (
          <img
            src={member.image}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            style={{ objectPosition: member.imagePosition === 'top' ? 'center top' : 'center' }}
          />
        ) : null}
      </div>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
      {member.bio ? <p>{member.bio}</p> : null}
    </article>
  )
}

function TeamSection({ title, rows }: { title: string; rows: TeamMember[][] }) {
  return (
    <section className="team-group">
      <h2>{title}</h2>
      <div className="team-group__rows">
        {rows.map((row, rowIndex) => (
          <div className="team-group__row" key={`${title}-${rowIndex}`}>
            {row.map((member) => <MemberCard member={member} key={member.name} />)}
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
