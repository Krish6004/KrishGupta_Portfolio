import { NextResponse } from "next/server";
import { portfolioConfig } from "@/data/portfolioConfig";

// Server-side in-memory cache
let cachedData: any = null;
let cacheTime = 0;
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

export async function GET() {
  const { username, apiUrl } = portfolioConfig.github;
  const now = Date.now();

  if (cachedData && now - cacheTime < CACHE_DURATION) {
    return NextResponse.json(
      { success: true, ...cachedData },
      {
        headers: {
          "Cache-Control": "public, max-age=600, s-maxage=600",
        },
      }
    );
  }

  try {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(`${apiUrl}/${username}`, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Krish-AI-OS-Portfolio",
      },
      next: { revalidate: 600 },
    });
    
    clearTimeout(id);

    if (!res.ok) {
      throw new Error(`GitHub responded with status: ${res.status}`);
    }

    const data = await res.json();
    
    cachedData = {
      username: data.login,
      avatarUrl: data.avatar_url,
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
      name: data.name,
      bio: data.bio,
      createdAt: data.created_at,
    };
    cacheTime = now;

    return NextResponse.json(
      { success: true, ...cachedData },
      {
        headers: {
          "Cache-Control": "public, max-age=600, s-maxage=600",
        },
      }
    );
  } catch (error: any) {
    console.error("Error fetching GitHub stats:", error);
    
    // If we have stale cache, return it even if expired to be graceful
    if (cachedData) {
      return NextResponse.json(
        { success: true, ...cachedData, isStale: true },
        {
          headers: {
            "Cache-Control": "public, max-age=60, s-maxage=60",
          },
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch GitHub stats",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store, must-revalidate",
        },
      }
    );
  }
}

