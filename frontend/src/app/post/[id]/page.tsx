'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import axios from 'axios';
import { useAuth } from '../../../context/AuthContext';

interface Post {
  _id: string;
  title: string;
  content: string;
  authorId: { _id: string; name: string };
  createdAt: string;
}

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/posts/${id}`)
      .then((res) => setPost(res.data));
  }, [id]);

  const handleDelete = async () => {
    if (confirm('Delete this post?')) {
      try {
        await axios.delete(`http://localhost:5000/posts/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        });
        window.location.href = '/';
      } catch (err) {
        alert('Failed to delete');
      }
    }
  };

  if (!post) return <div className="container mx-auto p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
      <p className="mb-2">By {post.authorId.name}</p>
      <div
        dangerouslySetInnerHTML={{ __html: post.content }}
        className="mb-4"
      />
      {user && user.id === post.authorId._id && (
        <div>
          <Link
            href={`/edit/${post._id}`}
            className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
          >
            Edit
          </Link>
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
