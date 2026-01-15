"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import AssignRoleExample from "./assign-role-example";
import { getAuth } from "firebase/auth";
import { app } from "@/lib/firebase";

interface UserData {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: string;
  creationTime: string;
}

export default function UsersPage() {
  const { user, role, loading } = useAuth();
  const router = useRouter();
  const [usersData, setUsersData] = useState<UserData[]>([]);
  const [fetchingUsers, setFetchingUsers] = useState(true);

  useEffect(() => {
    if (!loading && (!user || role !== 'admin')) {
      router.push('/dashboard'); // Redirect non-admins
    }
  }, [loading, user, role, router]);

  useEffect(() => {
    const fetchUsers = async () => {
      setFetchingUsers(true);
      try {
        // This is a client-side fetch, which is not ideal for listing all users
        // as it would require significant permissions in Firestore rules.
        // In a real application, you'd likely fetch this from a secure backend API
        // that uses the Firebase Admin SDK to list users.
        // For demonstration, we'll fetch from a hypothetical admin API.

        // This is a placeholder for a real API call to a Cloud Function or your own backend
        // that uses the Firebase Admin SDK to list users and their custom claims.
        // For now, we'll just show the currently logged in user if they are admin.

        if (user && role === 'admin') {
            const auth = getAuth(app);
            const currentUser = auth.currentUser;
            if (currentUser) {
                const idTokenResult = await currentUser.getIdTokenResult(true); // Force refresh to get latest claims
                setUsersData([
                    {
                        uid: currentUser.uid,
                        email: currentUser.email,
                        displayName: currentUser.displayName,
                        role: (idTokenResult.claims.role as string) || 'user',
                        creationTime: currentUser.metadata.creationTime || 'N/A',
                    }
                ]);
            }
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setFetchingUsers(false);
      }
    };

    if (!loading && user && role === 'admin') {
      fetchUsers();
    }
  }, [loading, user, role]);

  if (loading || fetchingUsers) {
    return <div>Loading users...</div>;
  }

  if (!user || role !== 'admin') {
    return (
      <div className="p-4 text-red-500">
        You do not have permission to view this page.
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="User Management"
        description="Manage all user accounts in the system. (Admin only)"
      />

      <Card>
        <CardHeader>
          <CardTitle>Assign User Roles</CardTitle>
          <CardDescription>
            Use this to assign roles (admin, reseller, user) to specific user UIDs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AssignRoleExample />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            A list of all users in your system. (Currently shows only logged-in admin)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>UID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usersData.length > 0 ? (
                usersData.map((userData) => (
                  <TableRow key={userData.uid}>
                    <TableCell className="font-medium">{userData.uid}</TableCell>
                    <TableCell>{userData.displayName || 'N/A'}</TableCell>
                    <TableCell>{userData.email || 'N/A'}</TableCell>
                    <TableCell>
                      <Badge variant={userData.role === "admin" ? "destructive" : "secondary"}>
                        {userData.role}
                      </Badge>
                    </TableCell>
                    <TableCell>{new Date(userData.creationTime).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>Edit (Coming Soon)</DropdownMenuItem>
                          <DropdownMenuItem>Delete (Coming Soon)</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center">
                    No users found or you do not have permission to view all users.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
