'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import axios from 'axios';
import { useAuth } from '../../../context/AuthContext';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });

interface Post {
  _id: string;
  title: string;
  content: string;
  authorId: { _id: string; name: string };
}

export default function Edit() {
  const { id } = useParams();
  const { token, user } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const router = useRouter();

  useEffect(() => {
    axios.get(`http://localhost:5000/posts/${id}`).then((res) => {
      if (res.data.authorId._id !== user?.id) {
        alert('Not authorized');
        router.push('/');
      } else {
        setTitle(res.data.title);
        setContent(res.data.content);
      }
    });
  }, [id, user, router]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/posts/${id}`,
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      router.push(`/post/${id}`);
    } catch (err) {
      alert('Failed to update post');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 w-full mb-2"
          required
        />
        <ReactQuill value={content} onChange={setContent} className="mb-4" />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </form>
    </div>
  );
}
