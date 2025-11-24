import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

export default function PageTransition({ children }) {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [transitionStage, setTransitionStage] = useState("fadeIn")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setIsLoading(true)
      setTransitionStage("fadeOut")
    }
  }, [location.pathname, displayLocation.pathname])

  const onTransitionEnd = () => {
    if (transitionStage === "fadeOut") {
      setDisplayLocation(location)
      setTransitionStage("fadeIn")
      setIsLoading(false)
      // Scroll ke atas dengan smooth behavior
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
      })
    }
  }

  return (
    <>
      {isLoading && (
        <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 z-[9999] overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 dark:from-blue-500 dark:via-blue-400 dark:to-blue-500"
            style={{
              width: '0%',
              animation: 'loading 0.5s ease-in-out forwards'
            }}
          ></div>
        </div>
      )}
      <div
        className={`page-transition ${transitionStage}`}
        onAnimationEnd={onTransitionEnd}
      >
        {children}
      </div>
    </>
  )
}

