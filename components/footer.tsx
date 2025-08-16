export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-4">
          <p className="text-lg">© {new Date().getFullYear()} Mohammad "Robert". All rights reserved.</p>
          <p className="text-sm opacity-80">Frontend Developer • Web Development & AI Integration</p>
        </div>
      </div>
    </footer>
  )
}
