'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Post {
  _id: string;
  title: string;
  content: string;
  authorId: { name: string };
  createdAt: string;
}

export default function Home() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    axios.get('http://localhost:5000/posts').then((res) => setPosts(res.data));
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Blog Posts</h1>
      {user && (
        <Link
          href="/create"
          className="bg-blue-500 text-white px-4 py-2 rounded mb-4 inline-block"
        >
          Create Post
        </Link>
      )}
      <div className="mt-4">
        {posts.map((post) => (
          <div key={post._id} className="border p-4 mb-4">
            <h2 className="text-xl">
              <Link href={`/post/${post._id}`}>{post.title}</Link>
            </h2>
            <p>By {post.authorId.name}</p>
            <p>{new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
