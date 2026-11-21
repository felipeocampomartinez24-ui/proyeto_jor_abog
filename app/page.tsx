import React from 'react';
import { getAllPosts, getFeaturedPost } from '@/sanity/lib/queries';
import HomeFeed from '@/components/HomeFeed';

export const revalidate = 60;

export default async function HomePage() {
  const [featuredPost, posts] = await Promise.all([
    getFeaturedPost(),
    getAllPosts(),
  ]);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <HomeFeed featuredPost={featuredPost} posts={posts} />
    </div>
  );
}
