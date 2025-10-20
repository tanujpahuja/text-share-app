import { sql } from '@vercel/postgres'

export async function GET(request, { params }) {
  try {
    const { id } = params
    
    // Get text and check if it exists and hasn't expired
    const result = await sql`
      SELECT text, expires_at 
      FROM shared_texts 
      WHERE id = ${id} AND expires_at > NOW()
      LIMIT 1
    `
    
    if (result.rows.length === 0) {
      return Response.json({ error: 'Text not found or expired' }, { status: 404 })
    }
    
    return Response.json({ text: result.rows[0].text })
  } catch (error) {
    console.error('Database error:', error)
    return Response.json({ error: 'Failed to retrieve text' }, { status: 500 })
  }
}