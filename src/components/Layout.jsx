import React, { useState, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false)
  const [collapsed, setCollapsed] = useState(isMobile)
  const mainRef = useRef(null)
  const location = useLocation()
  const scrollStore = useRef({})

  useEffect(() => {
    function onResize() {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      // keep collapsed true on mobile by default
      if (!mobile) setCollapsed(false)
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // preserve and restore scroll position inside main-content when navigating routes
  useEffect(() => {
    const key = location.pathname
    // restore saved scroll (if any) for this route
    const saved = scrollStore.current[key]
    if (mainRef.current) {
      if (typeof saved === 'number') {
        mainRef.current.scrollTop = saved
      }
      // if no saved position, don't change current scroll (preserve)
    }

    return () => {
      // save scroll when leaving route
      if (mainRef.current) {
        scrollStore.current[key] = mainRef.current.scrollTop
      }
    }
  }, [location])

  return (
    <div className="app-root">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} isMobile={isMobile} />

      <main className="main-content" ref={mainRef}>
        <div className="topbar">
          {isMobile && (
            <button className="menu-btn" onClick={() => setCollapsed(false)} aria-label="Open sidebar">☰</button>
          )}
        </div>

        <Outlet />
      </main>
    </div>
  )
}
