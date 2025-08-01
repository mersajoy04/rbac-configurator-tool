'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function AiRbacPage() {
  const supabase = createClient()
  const [command, setCommand] = useState('')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSendCommand = async () => {
    setLoading(true)
    setOutput('')

    // 🔁 Replace this with your Gemini / OpenAI call
    const response = await fetch('/api/parse-command', {
      method: 'POST',
      body: JSON.stringify({ command }),
    })

    const result = await response.json()
    console.log("Parsed result:", result)

    if (result.action === 'assign_permission') {
      // get role and permission IDs
      const { data: roles } = await supabase
        .from('roles')
        .select('*')
        .ilike('name', result.role)

      const { data: permissions } = await supabase
        .from('permissions')
        .select('*')
        .ilike('name', result.permission)

      if (!roles?.length || !permissions?.length) {
        setOutput('Role or permission not found')
        setLoading(false)
        return
      }

      const { error } = await supabase.from('role_permissions').insert([
        {
          role_id: roles[0].id,
          permission_id: permissions[0].id,
        },
      ])

      setOutput(error ? 'Failed to assign' : '✅ Assigned successfully')
    } else {
      setOutput('Unknown command')
    }

    setLoading(false)
  }

  return (
    <div className="p-6 max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Natural Language RBAC</h1>

      <Input
        placeholder='E.g. Give "Editor" the "edit articles" permission'
        value={command}
        onChange={(e) => setCommand(e.target.value)}
      />

      <Button onClick={handleSendCommand} disabled={loading}>
        {loading ? 'Processing...' : 'Submit'}
      </Button>

      {output && <div className="mt-4 p-3 border rounded">{output}</div>}
    </div>
  )
}
