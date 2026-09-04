export interface Skill {
  name: string
  level: number
  color: string
}

export interface Education {
  degree: string
  field: string
  institution: string
  year: string
}

export interface Socials {
  github: string
  linkedin: string
  twitter: string
  instagram: string
  email: string
}

export interface Stats {
  repos: string
  stars: string
  languages: string
  commits: string
}

export interface Profile {
  name: string
  handle: string
  title: string
  taglines: string[]
  bio: string
  bio2: string
  avatar: string
  githubUsername: string
  socials: Socials
  skills: Skill[]
  interests: string[]
  education: Education
  stats: Stats
}

export interface GitHubRepo {
  id: number
  name: string
  description: string
  html_url: string
  stargazers_count: number
  forks_count: number
  language: string
}

export interface GitHubProfile {
  avatar_url: string
  name: string
  bio: string
  public_repos: number
  followers: number
}
