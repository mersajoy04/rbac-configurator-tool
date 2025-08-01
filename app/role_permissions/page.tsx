'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type Role = { id: string; name: string }
type Permission = { id: string; name: string }
type RolePermissionMap = Record<string, boolean>

export default function RolePermissionManager() {
  const supabase = createClient()

  const [roles, setRoles] = useState<Role[]>([])
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null)
  const [rolePermissions, setRolePermissions] = useState<RolePermissionMap>({})

  // Fetch all roles & permissions
  useEffect(() => {
    const fetchData = async () => {
      const { data: rolesData } = await supabase.from('roles').select('*')
      const { data: permissionsData } = await supabase
        .from('permissions')
        .select('*')

      if (rolesData) setRoles(rolesData)
      if (permissionsData) setPermissions(permissionsData)
    }

    fetchData()
  }, [])

  // When role changes → fetch its permissions
  useEffect(() => {
    const fetchRolePermissions = async () => {
      if (!selectedRoleId) return

      const { data } = await supabase
        .from('role_permissions')
        .select('permission_id')
        .eq('role_id', selectedRoleId)

      const map: RolePermissionMap = {}
      data?.forEach((p) => {
        map[p.permission_id] = true
      })

      setRolePermissions(map)
    }

    fetchRolePermissions()
  }, [selectedRoleId])

  const togglePermission = async (permissionId: string) => {
    if (!selectedRoleId) return

    const currentlyAssigned = rolePermissions[permissionId]

    if (currentlyAssigned) {
      await supabase
        .from('role_permissions')
        .delete()
        .eq('role_id', selectedRoleId)
        .eq('permission_id', permissionId)
    } else {
      await supabase.from('role_permissions').insert([
        {
          role_id: selectedRoleId,
          permission_id: permissionId,
        },
      ])
    }

    setRolePermissions((prev) => ({
      ...prev,
      [permissionId]: !currentlyAssigned,
    }))
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Role ↔ Permissions Manager</h1>

      <div className="space-y-2">
        <label className="font-medium">Select a Role:</label>
        <select
          className="p-2 border rounded w-full"
          onChange={(e) => setSelectedRoleId(e.target.value)}
        >
          <option value="">-- Choose Role --</option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </div>

      {selectedRoleId && (
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Assign Permissions:</h2>
          <ul className="space-y-2">
            {permissions.map((perm) => (
              <li key={perm.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!!rolePermissions[perm.id]}
                  onChange={() => togglePermission(perm.id)}
                />
                <span>{perm.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
