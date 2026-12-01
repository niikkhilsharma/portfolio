"use client"

import { useEffect, useRef, useState, type ComponentType } from "react"

type ProjectCardProps = {
  title: string
  href?: string
  description: string
  dates: string
  tags: readonly string[]
  image?: string
  video?: string
  links?: readonly {
    icon: React.ReactNode
    type: string
    href: string
  }[]
  className?: string
}

export function LazyProjectCard(props: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [Card, setCard] = useState<ComponentType<ProjectCardProps> | null>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        void import("@/components/project-card").then((mod) => {
          setCard(() => mod.ProjectCard)
        })
      },
      { rootMargin: "320px 0px" }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="h-full min-h-72">
      {Card ? (
        <Card {...props} />
      ) : (
        <div className="h-full min-h-72 rounded-xl border border-border bg-muted" aria-hidden />
      )}
    </div>
  )
}
