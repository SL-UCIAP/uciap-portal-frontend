import { useState } from 'react'
import ResourceServers from './components/ResourceServers'
import NicFetcher from './components/NicFetcher'
import './App.css'

const TABS = [
  { key: 'servers', label: 'Resource Servers' },
  { key: 'fetch', label: 'Fetch by NIC' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('servers')

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="brand-icon">⬡</span>
            <div>
              <div className="brand-title">Document Aggregator</div>
              <div className="brand-sub">Centralized Resource Portal</div>
            </div>
          </div>
          <nav className="tab-nav">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                className={`tab-btn ${activeTab === tab.key ? 'tab-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main">
        {activeTab === 'servers' && <ResourceServers />}
        {activeTab === 'fetch' && <NicFetcher />}
      </main>

      <footer className="footer">
        UCIAM &mdash; Centralized Document Aggregator System
      </footer>
    </div>
  )
}
