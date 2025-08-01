// app/api/parse-command/route.ts

import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { command } = await req.json()

  // 🔍 Simple mock parser
  if (command.includes('give') && command.includes('permission')) {
    const roleMatch = command.match(/['"`](.*?)['"`]/g)
    if (roleMatch?.length >= 2) {
      const role = roleMatch[0].replace(/['"`]/g, '')
      const permission = roleMatch[1].replace(/['"`]/g, '')

      return NextResponse.json({
        action: 'assign_permission',
        role,
        permission,
      })
    }
  }

  return NextResponse.json({ error: 'Could not parse' }, { status: 400 })
}
