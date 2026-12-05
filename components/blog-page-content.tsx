"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { blogPosts } from "@/lib/blogs"
import { 
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Tag,
  Youtube
} from "lucide-react"
import { cn } from "@/lib/utils"

const categories = ["All", "CCTV", "Biometric", "Automation", "Access Control", "Fire Safety", "Networking"]

export default function BlogPageContent() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [newsletterEmail, setNewsletterEmail] = useState("")
  const [newsletterMessage, setNewsletterMessage] = useState("")
  const [isSubscribing, setIsSubscribing] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = filteredPosts.filter((post) => !post.featured)

  const subscribe = async (event: React.FormEvent) => {
    event.preventDefault()
    setNewsletterMessage("")
    try {
      setIsSubscribing(true)
      const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: newsletterEmail }) })
      const data = await response.json() as { error?: string }
      if (!response.ok) throw new Error(data.error || "Subscription failed")
      setNewsletterEmail("")
      setNewsletterMessage("Thank you — you’re subscribed.")
    } catch (error) { setNewsletterMessage(error instanceof Error ? error.message : "Subscription failed") } finally { setIsSubscribing(false) }
  }

  return (
    <section ref={sectionRef} className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Search and Filter */}
        <div className={cn(
          "flex flex-col md:flex-row gap-4 justify-between items-center mb-12 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border/50"
              aria-label="Search articles"
            />
          </div>
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                  activeCategory === category
                    ? "bg-accent text-accent-foreground"
                    : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        {featuredPost && activeCategory === "All" && !searchQuery && (
          <div className={cn(
            "mb-16 transition-all duration-700 delay-100",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Featured Card Wrapper */}
            <Link 
              href={`/blog/${featuredPost.slug}`}
              className="group grid lg:grid-cols-2 gap-8 bg-card rounded-3xl border border-border/50 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500 block hover:-translate-y-1 cursor-pointer"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                <Image
                  src={featuredPost.image || "/placeholder.svg"}
                  alt={featuredPost.title}
                  fill
                  sizes="(min-width: 96rem) 719px, (min-width: 80rem) 591px, (min-width: 64rem) 463px, (min-width: 48rem) 734px, (min-width: 40rem) 606px, calc(100vw - 34px)"
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                  Featured
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Tag className="h-4 w-4" />
                    {featuredPost.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {featuredPost.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {featuredPost.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4 group-hover:text-brand-green transition-colors duration-300">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed line-clamp-3">
                  {featuredPost.excerpt}
                </p>
                
                {/* Clean Indicator instead of Button */}
                <div className="inline-flex items-center gap-2 text-sm font-medium text-brand-green">
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.id}
              className={cn(
                "group block bg-card rounded-2xl border border-border/50 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${(index + 1) * 75}ms` }}
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  sizes="(min-width: 96rem) 468px, (min-width: 80rem) 382px, (min-width: 64rem) 297px, (min-width: 48rem) 350px, (min-width: 40rem) 606px, calc(100vw - 34px)"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm text-xs font-medium">
                  {post.category}
                </div>
              </div>

              {/* Content Container */}
              <div className="p-6 flex flex-col justify-between h-[220px]">
                <div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 line-clamp-2 group-hover:text-brand-green transition-colors duration-300">
                    {post.title}
                  </h3>
                  
                  {/* Excerpt */}
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>
                </div>

                {/* Smooth Sliding Arrow Indicator on Hover */}
                <div className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-green opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground mb-4">No articles found matching your criteria.</p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveCategory("All")
                setSearchQuery("")
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* YouTube CTA */}
        <div className={cn(
          "mt-20 p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-destructive/10 via-destructive/5 to-destructive/10 border border-destructive/20 text-center transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <Youtube className="h-12 w-12 text-destructive mx-auto mb-6" />
          <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Watch Our Video Tutorials
          </h3>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Subscribe to our YouTube channel for installation guides, product reviews, and security tips.
          </p>
          <Button
            size="lg"
            className="bg-destructive hover:bg-destructive text-destructive-foreground rounded-full px-8"
            asChild
          >
            <a href="https://www.youtube.com/@visionsecure_tech" target="_blank" rel="noopener noreferrer">
              <Youtube className="mr-2 h-5 w-5" />
              Subscribe on YouTube
            </a>
          </Button>
        </div>

        {/* Newsletter */}
        <div className={cn(
          "mt-12 p-8 lg:p-12 rounded-3xl bg-card border border-border/50 text-center transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <h3 className="font-display text-2xl font-bold text-foreground mb-4">
            Stay Updated
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Get the latest security tips and industry news delivered to your inbox.
          </p>
          <form onSubmit={subscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(event) => setNewsletterEmail(event.target.value)}
              className="flex-1 bg-background border-border/50"
              aria-label="Email address for newsletter"
              required
            />
            <Button type="submit" disabled={isSubscribing} className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
              {isSubscribing ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
          {newsletterMessage && <p className="mt-4 text-sm text-muted-foreground" aria-live="polite">{newsletterMessage}</p>}
        </div>
      </div>
    </section>
  )
}
