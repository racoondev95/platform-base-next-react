export default function DashboardLayout({
  children
}:  {
  children: React.ReactNode
}) {
  return (
    <html lang= "en">
      <body>
        <h1> My LAyout dashboard tsx with nextjs </h1>
        <main>{children}</main>
      </body>
    </html>
  )
}