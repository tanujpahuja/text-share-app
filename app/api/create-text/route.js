import { sql } from '@vercel/postgres'
import { nanoid } from 'nanoid'

export async function POST(request) {
  try {
    const { text } = await request.json()
    
    if (!text || text.length > 3000) {
      return Response.json({ error: 'Invalid text' }, { status: 400 })
    }

    // Generate a 6-character alphanumeric ID
    const id = nanoid(6)
    const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1000) // 12 hours from now
    
    // Insert into database
    await sql`
      INSERT INTO shared_texts (id, text, expires_at, created_at)
      VALUES (${id}, ${text}, ${expiresAt}, NOW())
    `
    
    return Response.json({ id })
  } catch (error) {
    console.error('Database error:', error)
    return Response.json({ error: 'Failed to save text' }, { status: 500 })
  }
}