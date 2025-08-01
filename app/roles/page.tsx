'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type Role = {
  id: string
  name: string
  created_at: string
}

export default function RoleManagementPage() {
  const supabase = createClient()

  const [roles, setRoles] = useState<Role[]>([])
  const [name, setName] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editedName, setEditedName] = useState("")

  const fetchRoles = async () => {
    const { data, error } = await supabase
      .from('roles')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setRoles(data)
    else console.error(error)
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  const handleAdd = async () => {
    if (!name) return alert("Role name is required")
    const { error } = await supabase.from("roles").insert([{ name }])
    if (!error) {
      setName("")
      fetchRoles()
    } else {
      alert("Failed to create role: " + error.message)
    }
  }

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("roles").delete().eq("id", id)
    if (!error) fetchRoles()
  }

  const handleUpdate = async () => {
    if (!editingId || !editedName) return
    const { error } = await supabase
      .from("roles")
      .update({ name: editedName })
      .eq("id", editingId)
    if (!error) {
      setEditingId(null)
      setEditedName("")
      fetchRoles()
    }
  }

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Role Manager</h1>

      <div className="flex gap-4">
        <Input
          placeholder="New Role Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button onClick={handleAdd}>Add Role</Button>
      </div>

      <ul className="space-y-3">
        {roles.map((role) => (
          <li
            key={role.id}
            className="border p-3 rounded flex justify-between items-center"
          >
            {editingId === role.id ? (
              <div className="flex gap-2 items-center w-full">
                <Input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                />
                <Button size="sm" onClick={handleUpdate}>
                  Save
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className="flex justify-between items-center w-full">
                <p className="font-medium">{role.name}</p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => {
                      setEditingId(role.id)
                      setEditedName(role.name)
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(role.id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
