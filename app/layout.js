import './globals.css'

export const metadata = {
  title: 'Text Share - Share Text Instantly',
  description: 'Share text with temporary links that auto-delete in 12 hours',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}