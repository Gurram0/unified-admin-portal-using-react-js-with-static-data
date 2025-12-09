import React from 'react'

export default function Settings() {
  return (
    <div className="page settings-page">
      <h2>Settings</h2>
      <form className="settings-form" onSubmit={e => e.preventDefault()}>
        <label>
          Portal name
          <input defaultValue="Unified Admin Portal" />
        </label>
        <label>
          Notifications
          <select defaultValue="enabled">
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
        </label>
        <div className="form-actions">
          <button type="submit">Save</button>
        </div>
      </form>
    </div>
  )
}
