import { NextResponse } from 'next/server'

const GITHUB_USERNAME = 'masterharry9889'

export async function GET() {
  try {
    const [reposRes, profileRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`, {
        next: { revalidate: 300 }, // Cache for 5 minutes
      }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        next: { revalidate: 300 },
      }),
    ])

    if (!reposRes.ok || !profileRes.ok) {
      return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 })
    }

    const reposData = await reposRes.json()
    const profileData = await profileRes.json()

    const filteredRepos = Array.isArray(reposData)
      ? reposData.filter((r: { name: string }) => r.name !== GITHUB_USERNAME)
      : []

    return NextResponse.json({
      repos: filteredRepos,
      profile: profileData,
    })
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
