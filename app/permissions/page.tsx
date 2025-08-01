// app/permissions/page.tsx
"use client"

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Permission = {
  id: string;
  name: string;
  description: string;
  created_at: string;
};

export default function PermissionsPage() {
  const supabase = createClient();
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Fetch permissions
  const fetchPermissions = async () => {
    const { data, error } = await supabase.from("permissions").select("*").order("created_at", { ascending: false });
    if (data) setPermissions(data);
    else console.error(error);
  };

  useEffect(() => {
    fetchPermissions();
  }, []);

  // Create a new permission
  const handleAdd = async () => {
    if (!name) return alert("Name required");
    await supabase.from("permissions").insert([{ name, description }]);
    setName("");
    setDescription("");
    fetchPermissions();
  };

  // Delete a permission
  const handleDelete = async (id: string) => {
    await supabase.from("permissions").delete().eq("id", id);
    fetchPermissions();
  };

  return (
    <div className="p-6 space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Permission Manager</h1>

      <div className="flex gap-4">
        <Input placeholder="Permission Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} />
        <Button onClick={handleAdd}>Add</Button>
      </div>

      <ul className="space-y-2">
        {permissions.map((perm) => (
          <li key={perm.id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <p className="font-medium">{perm.name}</p>
              <p className="text-sm text-gray-500">{perm.description}</p>
            </div>
            <Button variant="destructive" onClick={() => handleDelete(perm.id)}>Delete</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
