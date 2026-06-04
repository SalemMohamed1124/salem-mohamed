"use client"

import { useEffect, useState } from "react"

export default function HomePageShell({
  children,
}: {
  children: React.ReactNode
}) {
  const [renderKey, setRenderKey] = useState(0)

  useEffect(() => {
    const resetHomePage = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" })
      setRenderKey((currentKey) => currentKey + 1)
    }

    const handlePageShow = () => {
      resetHomePage()
    }

    const handlePopState = () => {
      window.requestAnimationFrame(() => {
        resetHomePage()
      })
    }

    resetHomePage()
    window.addEventListener("pageshow", handlePageShow)
    window.addEventListener("popstate", handlePopState)

    return () => {
      window.removeEventListener("pageshow", handlePageShow)
      window.removeEventListener("popstate", handlePopState)
    }
  }, [])

  return <div key={renderKey}>{children}</div>
}
