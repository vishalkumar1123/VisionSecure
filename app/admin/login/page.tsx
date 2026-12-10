"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react"
import styles from "./login.module.css"

export default function LoginPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    setLoading(true)
    setError("")

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (!result) {
        setError("Unable to sign in. Please try again.")
        return
      }

      if (result.error) {
        setError("Invalid email or password.")

        return
      }

      router.refresh()
      router.push("/admin/dashboard")
    } catch (err) {
      console.error(err)
      setError("Login failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={styles.screen}>
      <section className={styles.frame} aria-labelledby="admin-sign-in-heading">
        <header className={styles.header}>
          <Link href="/" prefetch={false} className={styles.logo}>
            <Image
              src="/images/Visionsecuretech_logo.png"
              alt="VisionSecure Smart Technologies home"
              width={849}
              height={294}
              sizes="168px"
              loading="eager"
            />
          </Link>
          <h1 id="admin-sign-in-heading" className={styles.heading}>Welcome <em>back</em></h1>
          <p className={styles.subtitle}>Sign in to your VisionSecure admin workspace.</p>
        </header>

        <form onSubmit={handleLogin} aria-label="Admin sign-in" aria-busy={loading} className={styles.form}>
          <div>
            <label htmlFor="admin-email" className="mb-2 block text-sm font-semibold">Email address</label>
            <div className={styles.field}>
              <Mail aria-hidden="true" />
              <input
                id="admin-email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="username"
                autoCapitalize="none"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-2 block text-sm font-semibold">Password</label>
            <div className={styles.field}>
              <LockKeyhole aria-hidden="true" />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className={styles.visibility}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-controls="admin-password"
              >
                {showPassword ? <EyeOff aria-hidden="true" size={19} /> : <Eye aria-hidden="true" size={19} />}
              </button>
            </div>
          </div>

          {error && <p role="alert" className={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} className={styles.submit}>
            {loading ? "Signing in…" : "Sign in"}
            {!loading && <ArrowRight aria-hidden="true" size={18} />}
          </button>
        </form>

        <footer className={styles.help}>
          <p>Need help accessing your account? Contact an administrator.</p>
          <Link href="/" prefetch={false} className={styles.back}>
            <ArrowLeft aria-hidden="true" size={16} />
            Back to website
          </Link>
        </footer>
      </section>
    </main>
  )
}
