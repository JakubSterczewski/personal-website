import { profile } from '../../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/8 px-6 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-mono text-[11.5px] text-bone-600">
          © {new Date().getFullYear()} {profile.name} · Warsaw
        </p>
        <p className="font-mono text-[11.5px] text-bone-600">
          Built with React, TypeScript and Tailwind. Static, self-hosted.
        </p>
      </div>
    </footer>
  )
}
