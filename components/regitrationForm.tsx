"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from 'next/navigation';

const postUser = async (newData : any) => {
  const res = await fetch('http://localhost:4000/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(newData),
  });
  return res.json();
};



export default function RegisterPage() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const router = useRouter();
  
  const mutation = useMutation({
    mutationFn: postUser,
    mutationKey: ['Registering User'],
    onSuccess: (data) => {
        router.push("/")
    }
  });
  
  if (mutation.isPending) return <span>Submitting...</span>;
  if (mutation.error) return <span>Error: {mutation.error.message}</span>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic frontend validation
    if (!username || !password) {
      setError("Username and password are required");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    mutation.mutate({name: name,username: username,password: password})
    
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}
        {success && <p className="text-green-500 mb-2">{success}</p>}

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 p-2 text-slate-600 border rounded"
        />

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 p-2 border rounded text-slate-600"
          required
        />

        <input
          type="password"
          placeholder="Password"
          
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 text-slate-600 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
