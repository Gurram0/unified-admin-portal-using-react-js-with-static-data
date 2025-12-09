import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const NavItem = ({ to, icon, label, collapsed }) => {
  const navigate = useNavigate()
  return (
    <a
      href={to}
      onClick={e => {
        e.preventDefault()
        navigate(to)
      }}
      className={'nav-item'}
    >
      <span className="nav-icon">{icon}</span>
      {!collapsed && <span className="nav-label">{label}</span>}
    </a>
  )
}

export default function Sidebar({ collapsed, setCollapsed, isMobile }) {
  const rootClass = ['sidebar']
  if (collapsed) rootClass.push('collapsed')
  // on mobile, when not collapsed we treat sidebar as overlay
  if (isMobile && !collapsed) rootClass.push('overlay')

  return (
    <>
      <aside className={rootClass.join(' ')}>
        <div className="sidebar-top">
          <div className="brand">UAP</div>
          <button className="collapse-btn" onClick={() => setCollapsed(c => !c)} aria-label="Toggle sidebar">
            {isMobile ? (collapsed ? '☰' : '✕') : (collapsed ? '»' : '«')}
          </button>
        </div>

        <nav className="nav">
          <NavItem to="/dashboard" icon={'📊'} label={'Dashboard'} collapsed={collapsed} />
          <NavItem to="/chat" icon={'💬'} label={'Chat'} collapsed={collapsed} />
          <NavItem to="/users" icon={'👥'} label={'Users'} collapsed={collapsed} />
          <NavItem to="/settings" icon={'⚙️'} label={'Settings'} collapsed={collapsed} />
        </nav>

        <div className="sidebar-footer">v1.0</div>
      </aside>

      {/* backdrop only shown on mobile when sidebar overlay is open */}
      {isMobile && !collapsed && <div className="sidebar-backdrop" onClick={() => setCollapsed(true)} />}
    </>
  )
}
