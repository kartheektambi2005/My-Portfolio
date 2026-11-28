export interface Education {
  id: string
  degree: string
  school: string
  years: string
  /** Optional link to the college website. */
  url?: string
}

export const education: Education[] = [
  {
    id: 'btech',
    degree: 'B.Tech, Electronics and Communication Engineering',
    school: 'NBKR Institute of Science and Technology, Andhra Pradesh',
    years: '2022 – 2026',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (MPC)',
    school: 'Vowel Junior College',
    years: '2020 – 2022',
  },
]
