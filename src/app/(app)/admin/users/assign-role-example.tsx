'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AssignRoleExample() {
  const { user, role, loading } = useAuth();
  const [targetUid, setTargetUid] = useState('');
  const [targetRole, setTargetRole] = useState<'admin' | 'reseller' | 'user'>('user');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleAssignRole = async () => {
    setMessage('');
    setError('');

    if (!user || role !== 'admin') {
      setError('You must be an authenticated administrator to perform this action.');
      return;
    }

    if (!targetUid) {
      setError('Please enter a User UID.');
      return;
    }

    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) {
        setError('Authentication token not found.');
        return;
      }

      const response = await fetch('/api/set-role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${idToken}`,
        },
        body: JSON.stringify({ uid: targetUid, role: targetRole }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);
      } else {
        setError(data.error || 'Failed to assign role.');
      }
    } catch (err) {
      console.error('Error assigning role:', err);
      setError('An unexpected error occurred.');
    }
  };

  if (loading) {
    return <p>Loading authentication status...</p>;
  }

  if (!user || role !== 'admin') {
    return (
      <div className="p-4 text-red-500">
        You do not have permission to access this page. Only administrators can assign roles.
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Assign User Role (Admin Only)</h1>
      <div className="space-y-4 max-w-md">
        <div>
          <Label htmlFor="uid">User UID</Label>
          <Input
            id="uid"
            value={targetUid}
            onChange={(e) => setTargetUid(e.target.value)}
            placeholder="Enter user UID"
          />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <Select value={targetRole} onValueChange={(value: 'admin' | 'reseller' | 'user') => setTargetRole(value)}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="reseller">Reseller</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleAssignRole}>Assign Role</Button>
        {message && <p className="text-green-500">{message}</p>}
        {error && <p className="text-red-500">{error}</p>}
      </div>
      <p className="mt-4 text-sm text-gray-600">
        Note: The assigned role will take effect after the user's ID token is refreshed (e.g., on next login or token refresh).
      </p>
    </div>
  );
}
