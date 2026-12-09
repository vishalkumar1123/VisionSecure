"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react"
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
    <main className={styles.screen} aria-labelledby="admin-sign-in-heading">
      <div className={styles.frame}>
        <div className={styles.identity}>
          <Link href="/" prefetch={false} className={styles.logo}>
            <Image
              src="/images/Visionsecuretech_logo.png"
              alt="VisionSecure Smart Technologies home"
              width={849}
              height={294}
              sizes="144px"
              loading="eager"
            />
          </Link>
          <div className={styles.identityCopy}>
            <p className="font-display text-3xl leading-tight font-extrabold tracking-tight">VisionSecure Workspace</p>
            <p className="mt-3 max-w-64 text-sm leading-6 text-blue-100">
              Manage enquiries, follow-ups, and installations from one place.
            </p>
          </div>
        </div>

        <div className={styles.signIn}>
          <div className="mb-7">
            <span className={styles.shield} aria-hidden="true"><ShieldCheck size={23} /></span>
            <h1 id="admin-sign-in-heading" className="font-display mt-4 text-[clamp(2rem,5vw,2.6rem)] leading-tight font-extrabold tracking-tight">Sign in</h1>
            <p className={`${styles.muted} mt-2 text-sm leading-6`}>Use your VisionSecure staff account.</p>
          </div>

          <form onSubmit={handleLogin} aria-busy={loading} className="grid grid-cols-1 gap-5">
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

          <div className={styles.help}>
            <p className={`${styles.muted} text-sm leading-6`}>Need help accessing your account? Contact an administrator.</p>
            <Link href="/" prefetch={false} className={styles.back}>
              <ArrowLeft aria-hidden="true" size={16} />
              Back to website
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
