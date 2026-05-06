"use client"

import Link from "next/link"
import { useAuth, UserButton, SignInButton } from "@clerk/nextjs"
import { Button } from "@/components/ui/button"
import { SearchIcon, BookOpenIcon, ZapIcon } from "lucide-react"
import { motion } from "framer-motion"

export default function Navbar() {
  const { isSignedIn } = useAuth()

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-dark mx-6 mt-4 rounded-2xl"
    >
      <div className="flex items-center gap-2">
        <div className="bg-emerald-500 p-1.5 rounded-lg">
          <BookOpenIcon className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">ResearchAI</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <Link href="#features" className="hover:text-emerald-400 transition-colors">Features</Link>
        <Link href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</Link>
        <Link href="#about" className="hover:text-emerald-400 transition-colors">About</Link>
      </div>

      <div className="flex items-center gap-4">
        {isSignedIn ? (
          <>
            <Link href="/dashboard">
              <Button variant="ghost" className="text-zinc-300 hover:text-emerald-400 hover:bg-emerald-500/10">
                Dashboard
              </Button>
            </Link>
            <UserButton />
          </>
        ) : (
          <>
            <SignInButton mode="modal">
              <Button variant="ghost" className="text-zinc-300 hover:text-emerald-400">
                Sign In
              </Button>
            </SignInButton>
            <Link href="/sign-up">
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl px-5 shadow-[0_0_15px_-3px_#10b981]">
                Get Started
              </Button>
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  )
}
