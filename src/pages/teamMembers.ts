export interface Officer {
  slug: string
  name: string
  role: string
  preview: string
  bio: string
  imagePosition?: 'top'
}

export type TeamMember = Officer | { role: string }

export const executiveRows: TeamMember[][] = [
  [
    {
      slug: 'tony-ruelas',
      name: 'Tony Ruelas',
      role: 'President',
      preview: 'Tony studies physics and computer engineering with an emphasis on controls and vision.',
      bio: 'Tony is a fourth-year double major in physics and computer engineering with an emphasis on controls and vision. He founded Santa Barbara Aeronautics to build an organization focused on creating innovative unmanned systems. In his free time, he enjoys DJing and photography.',
    },
    {
      slug: 'yael-carranza',
      name: 'Yael Carranza',
      role: 'Vice President',
      preview: 'Yael studies electrical engineering and has worked with infrared sensors, robotics, and haptics.',
      bio: 'Yael is a fourth-year electrical engineering major with experience in Linux driver configuration, infrared sensing, robotics, and haptic devices. He works at a thermal imaging and automotive electronics company in Goleta, is building a startup, and has been involved with several multicultural organizations on campus. In his free time, he makes music and enjoys hiking, working out, and reading.',
      imagePosition: 'top',
    },
  ],
  [
    {
      slug: 'grace-holtzclaw',
      name: 'Grace Holtzclaw',
      role: 'Technology Director',
      preview: 'Grace studies computer engineering and is interested in embedded firmware, avionics, and robotics.',
      bio: 'Grace is a third-year computer engineering major at UCSB with interests in embedded firmware, avionics, CAD modeling, and robotics. Outside of SB Aero, she conducts hydrology sensor research on campus, leads a local youth coding outreach program, and is working toward her private pilot’s license. She spends her free time rock climbing, hiking, and learning guitar.',
    },
    {
      slug: 'luis-martinez',
      name: 'Luis Martinez',
      role: 'Financial Director',
      preview: 'Luis studies economics and is pursuing a Technology Management certificate.',
      bio: 'Luis is a fourth-year economics major pursuing a Technology Management (TMP) certificate. He is interested in technology and STEM and hopes to build a career on the business side of those fields. Outside of school, he enjoys fitness, sports, and trying new places to eat.',
    },
    {
      slug: 'amy-mcgraw',
      name: 'Amy McGraw',
      role: 'Administrative Director',
      preview: 'Amy transferred to UCSB to study English after also studying computer science.',
      bio: 'Amy is an English major who transferred to UCSB as a junior after four years at her local community college. She spent two and a half years studying computer science, focusing on C++ programming, before switching to English. She also took several automotive technology courses before earning her associate degree. Outside of school and SB Aero, she enjoys sewing, crocheting, and singing.',
    },
  ],
]

export const chairRows: TeamMember[][] = [
  [
    {
      slug: 'ana-shrivastava',
      name: 'Ana Shrivastava',
      role: 'Creative Media & Design Chair',
      preview: 'Ana is an artist and aspiring intellectual property lawyer who leads SB Aero’s social media.',
      bio: 'Ana is an aspiring copyright and intellectual property lawyer who loves being involved in her community. She has spent much of her life learning to draw and paint and leads social media and advertising for SB Aero. She always carries an evil eye with her.',
    },
    {
      role: 'Business Chair',
    },
  ],
]

export const projectLeadRows: TeamMember[][] = [
  [
    {
      slug: 'luis-tony-mendoza',
      name: 'Luis (Tony) Mendoza',
      role: 'Skyscout System Integration Lead',
      preview: 'Tony studies computer science and physics and is interested in space systems integration.',
      bio: 'Tony is a fourth-year computer science major with a minor in physics and an interest in space systems integration. His experience includes hardware–software integration, optical testing and test station development, and scientific programming. He enjoys listening to music, spending time with friends, and watching trivia videos on YouTube.',
    },
    {
      slug: 'parker-johnston',
      name: 'Parker Johnston',
      role: 'Research & Development PCB Design Lead',
      preview: 'Parker studies electrical engineering at UCSB and is interested in semiconductors and photonics.',
      bio: 'Parker is an electrical engineering major at UCSB interested in semiconductors and photonics. He plans to attend graduate school, works with the Schow Group, and will soon join the campus Protofab. At SB Aero, he develops hardware for Skyscout and researches fiber-optic technologies. Outside the lab, he plays volleyball indoors and on the beach.',
    },
  ],
  [
    {
      slug: 'isaac-perez-aguineca',
      name: 'Isaac Perez-Aguineca',
      role: 'Condor Project Lead',
      preview: 'Isaac studies mechanical engineering and physics and leads SB Aero’s Condor project.',
      bio: 'Isaac is a UCSB student and researcher studying mechanical engineering and physics. His interest in aerial and autonomous systems led him to spearhead development of SB Aero’s long-range drone for documenting California’s coastal marine life. His long-term goal is to become an astronaut.',
      imagePosition: 'top',
    },
    {
      slug: 'jacob-ismael',
      name: 'Jacob Ismael',
      role: 'Research & Development Firmware Lead',
      preview: 'Jacob studies computer engineering and develops flight controls for drones and rocketry.',
      bio: 'Jacob is a fourth-year computer engineering major with experience developing flight controls for drones and rocketry. He is active in Santa Barbara’s embedded avionics development groups and is developing in-house flight computer and electronic speed controller stacks for SB Aero’s drones. In his free time, he enjoys spending time with friends, watching the Niners, and cooking new meals.',
      imagePosition: 'top',
    },
  ],
]

const members = [...executiveRows, ...chairRows, ...projectLeadRows].flat()

export function findOfficer(slug: string | undefined): Officer | undefined {
  return members.find((member): member is Officer => 'slug' in member && member.slug === slug)
}
