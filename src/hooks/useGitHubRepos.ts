'use client'

import { useState, useEffect, useCallback } from 'react'
import { GitHubRepo, GitHubProfile } from '../types/portfolio'

const GITHUB_USERNAME = 'masterharry9889'
const CACHE_KEY = 'github_repos_cache'
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [profile, setProfile] = useState<GitHubProfile | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      const cached = typeof window !== 'undefined' ? sessionStorage.getItem(CACHE_KEY) : null
      if (cached) {
        const { data, timestamp } = JSON.parse(cached)
        if (Date.now() - timestamp < CACHE_TTL) {
          setRepos(data.repos)
          setProfile(data.profile)
          setLoading(false)
          return
        }
      }
    } catch {}

    setLoading(true)
    try {
      // First try internal Next.js Route Handler
      const res = await fetch('/api/github')
      if (res.ok) {
        const data = await res.json()
        setRepos(data.repos || [])
        setProfile(data.profile || null)
        if (typeof window !== 'undefined') {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }))
        }
        setLoading(false)
        return
      }

      // Direct GitHub API fallback
      const [reposRes, profileRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
      ])

      if (!reposRes.ok || !profileRes.ok) throw new Error('GitHub API error')

      const [reposData, profileData] = await Promise.all([reposRes.json(), profileRes.json()])
      const filtered = reposData.filter((r: GitHubRepo) => r.name !== GITHUB_USERNAME)

      setRepos(filtered)
      setProfile(profileData)
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ data: { repos: filtered, profile: profileData }, timestamp: Date.now() })
        )
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch repositories')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, CACHE_TTL)
    return () => clearInterval(interval)
  }, [fetchData])

  return { repos, profile, loading, error, refetch: fetchData }
}

export const langColors: Record<string, string> = {
  Python: '#3572A5',
  'Jupyter Notebook': '#DA5B0B',
  JavaScript: '#F1E05A',
  TypeScript: '#3178C6',
  Java: '#B07219',
  HTML: '#E44B23',
  CSS: '#563D7C',
  C: '#555555',
  'C++': '#F34B7D',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Swift: '#FA7343',
  default: '#aaaaaa',
}

export const getLangColor = (lang?: string): string =>
  lang && langColors[lang] ? langColors[lang] : langColors.default
