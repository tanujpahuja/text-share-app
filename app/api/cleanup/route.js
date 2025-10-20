import { sql } from '@vercel/postgres'

export async function GET() {
  try {
    // Delete expired texts
    const result = await sql`
      DELETE FROM shared_texts 
      WHERE expires_at < NOW()
    `
    
    return Response.json({ 
      message: 'Cleanup completed', 
      deletedCount: result.rowCount 
    })
  } catch (error) {
    console.error('Cleanup error:', error)
    return Response.json({ error: 'Cleanup failed' }, { status: 500 })
  }
}