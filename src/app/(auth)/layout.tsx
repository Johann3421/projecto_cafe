export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bark-900 via-espresso-900 to-bark-800 p-4">
      {children}
    </div>
  )
}
