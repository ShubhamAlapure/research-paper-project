import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#030712]">
      <SignUp 
        appearance={{
          elements: {
            formButtonPrimary: "bg-emerald-600 hover:bg-emerald-500 text-sm normal-case",
            card: "bg-zinc-900 border border-white/10 shadow-2xl",
            headerTitle: "text-white",
            headerSubtitle: "text-zinc-400",
            socialButtonsBlockButton: "text-white border-white/10 hover:bg-white/5",
            socialButtonsBlockButtonText: "text-white font-medium",
            dividerLine: "bg-white/10",
            dividerText: "text-zinc-500",
            formFieldLabel: "text-zinc-300",
            formFieldInput: "bg-black/50 border-white/10 text-white focus:border-emerald-500",
            footerActionText: "text-zinc-400",
            footerActionLink: "text-emerald-400 hover:text-emerald-300"
          }
        }}
      />
    </div>
  )
}
