'use client';

import { useState } from 'react';
import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Button } from '@/components/ui/button';

interface User {
  id: string;
  name: string;
  email: string;
}

export default function FirestoreExample() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const addUser = async () => {
    try {
      const docRef = await addDoc(collection(db, 'users'), {
        name: 'John Doe',
        email: 'john.doe@example.com',
      });
      console.log('Document written with ID: ', docRef.id);
      alert('User added successfully!');
    } catch (e) {
      console.error('Error adding document: ', e);
      alert('Error adding user.');
    }
  };

  const getUsers = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const usersData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as User[];
      setUsers(usersData);
    } catch (e) {
      console.error('Error getting documents: ', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Firestore Example</h1>
      <div className="flex gap-4 mb-4">
        <Button onClick={addUser}>Add User</Button>
        <Button onClick={getUsers}>Get Users</Button>
      </div>
      {loading && <p>Loading...</p>}
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="p-2 border rounded">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
