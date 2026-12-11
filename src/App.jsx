import { useState } from 'react'
import {
  Bell, ChevronRight, CircleDollarSign, Clock3, LayoutDashboard,
  Menu, ShieldCheck, Trophy, Users, WalletCards, X, BarChart3,
  Plus, CalendarDays, Megaphone, History,
} from 'lucide-react'
import './index.css'

const initialMarkets = [
  { id: 1, name: 'Kalyan Dream', open: '10:45 AM', close: '12:45 PM', status: 'Open', result: '4-2-7', accent: '#ffb703' },
  { id: 2, name: 'Mumbai Star', open: '11:30 AM', close: '01:30 PM', status: 'Open', result: '1-8-3', accent: '#8b5cf6' },
  { id: 3, name: 'Royal Matka', open: '01:15 PM', close: '03:15 PM', status: 'Upcoming', result: '---', accent: '#ec4899' },
  { id: 4, name: 'Gold King', open: '03:45 PM', close: '05:45 PM', status: 'Upcoming', result: '---', accent: '#22c55e' },
]

const resultHistory = [
  { market: 'Kalyan Dream', date: '11 Dec', open: '147', close: '589', jodi: '78' },
  { market: 'Mumbai Star', date: '11 Dec', open: '236', close: '470', jodi: '60' },
  { market: 'Royal Matka', date: '11 Dec', open: '358', close: '469', jodi: '56' },
  { market: 'Gold King', date: '11 Dec', open: '124', close: '680', jodi: '40' },
]

function App() {
  const [view, setView] = useState('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)
  const [markets, setMarkets] = useState(initialMarkets)
  const [points, setPoints] = useState(2840)
  const [bets, setBets] = useState([
    { id: 1, market: 'Kalyan Dream', type: 'Jodi', number: '78', amount: 100, result: 'Pending' },
  ])
  const [betModal, setBetModal] = useState(null)
  const [toast, setToast] = useState('')

  const [adminTab, setAdminTab] = useState('overview')
  const [marketModal, setMarketModal] = useState(false)

  const today = 'Fri, 11 Dec, 2026'

  function notify(message) {
    setToast(message)
    window.setTimeout(() => setToast(''), 2600)
  }

  function submitBet(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const amount = Number(form.get('amount'))
    if (!amount || amount > points) {
      notify(amount > points ? 'Virtual points are insufficient' : 'Enter a valid points amount')
      return
    }
    const number = String(form.get('number')).trim()
    if (!number) {
      notify('Enter a valid number')
      return
    }
    setPoints((value) => value - amount)
    setBets((value) => [{
      id: Date.now(),
      market: betModal.name,
      type: form.get('type'),
      number,
      amount,
      result: 'Pending',
    }, ...value])
    setBetModal(null)
    notify('Demo bet placed successfully')
  }

  function addMarket(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name')).trim()
    if (!name) return
    setMarkets((value) => [...value, {
      id: Date.now(), name, open: form.get('open'), close: form.get('close'),
      status: 'Upcoming', result: '---', accent: '#06b6d4',
    }])
    setMarketModal(false)
    notify('Market added to demo schedule')
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'markets', label: 'Live Markets', icon: Clock3 },
    { id: 'wallet', label: 'Virtual Wallet', icon: WalletCards },
    { id: 'history', label: 'Bet History', icon: History },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck },
  ]

  return (
    <div className="app-shell">
      {toast && <div className="toast">{toast}</div>}

      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">M</div>
          <div><strong>MATKA</strong><span>DEMO</span></div>
          <button className="icon-button close-menu" onClick={() => setMenuOpen(false)}><X size={18} /></button>
        </div>
        <nav>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button key={item.id} className={view === item.id ? 'nav-item active' : 'nav-item'}
                onClick={() => { setView(item.id); setMenuOpen(false) }}>
                <Icon size={19} /><span>{item.label}</span>
              </button>
            )
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="demo-seal"><ShieldCheck size={18} /><span>Demo Only</span></div>
          <button className="profile-mini">
            <div className="avatar">AR</div>
            <div><strong>Arjun Rao</strong><span>Pro Member</span></div>
            <ChevronRight size={16} />
          </button>
        </div>
      </aside>
      {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
          <div className="top-date"><span>Thursday</span><strong>{today}</strong></div>
          <div className="top-actions">
            <div className="points-pill"><CircleDollarSign size={18} /><span>Virtual Points</span><strong>{points.toLocaleString()}</strong></div>
            <button className="icon-button notification"><Bell size={19} /><i /></button>
          </div>
        </header>

        {view === 'admin' ? (
          <AdminPanel
            adminTab={adminTab} setAdminTab={setAdminTab}
            markets={markets}
            onAddMarket={() => setMarketModal(true)} notify={notify}
          />
        ) : (
          <div className="content">
            {view === 'dashboard' && (
              <>
                <section className="welcome">
                  <div>
                    <p className="eyebrow">WELCOME BACK</p>
                    <h1>Good morning, Arjun</h1>
                    <p>Explore today’s virtual markets and check your simulation activity.</p>
                  </div>
                  <div className="live-status"><span /> LIVE DEMO</div>
                </section>

                <section className="stat-grid">
                  <StatCard icon={WalletCards} label="Virtual Balance" value={points.toLocaleString()} trend="+240 this week" color="#ffb703" />
                  <StatCard icon={Trophy} label="Demo Wins" value="18" trend="72% success" color="#22c55e" />
                  <StatCard icon={BarChart3} label="Active Bets" value={String(bets.filter((b) => b.result === 'Pending').length)} trend="2 markets" color="#8b5cf6" />
                  <StatCard icon={Users} label="Community" value="12.4K" trend="+8.2%" color="#ec4899" />
                </section>

                <section className="section-head">
                  <div><p className="eyebrow">TODAY’S</p><h2>Live Markets</h2></div>
                  <button className="text-button" onClick={() => setView('markets')}>View all <ChevronRight size={16} /></button>
                </section>

                <section className="market-grid">
                  {markets.slice(0, 4).map((market) => (
                    <article className="market-card" key={market.id}>
                      <div className="market-accent" style={{ background: market.accent }} />
                      <div className="market-top">
                        <div className="market-logo" style={{ color: market.accent }}>{market.name.slice(0, 1)}</div>
                        <span className={`status ${market.status.toLowerCase()}`}>{market.status}</span>
                      </div>
                      <h3>{market.name}</h3>
                      <div className="market-times"><span>{market.open}</span><i>→</i><span>{market.close}</span></div>
                      <div className="market-result"><span>Last result</span><strong>{market.result}</strong></div>
                      <button className="place-button" onClick={() => setBetModal(market)}>Place Demo Bet</button>
                    </article>
                  ))}
                </section>

                <section className="dashboard-bottom">
                  <div className="panel result-panel">
                    <div className="panel-head"><div><p className="eyebrow">OFFICIAL</p><h2>Today’s Results</h2></div><CalendarDays size={20} /></div>
                    <ResultTable />
                  </div>
                  <div className="panel activity-panel">
                    <div className="panel-head"><div><p className="eyebrow">RECENT</p><h2>Activity</h2></div></div>
                    <div className="activity-list">
                      {bets.slice(0, 4).map((bet) => (
                        <div className="activity-row" key={bet.id}>
                          <div className="activity-icon"><Trophy size={17} /></div>
                          <div><strong>{bet.market}</strong><span>{bet.type} · {bet.number}</span></div>
                          <b>-{bet.amount}</b>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}

            {view === 'markets' && (
              <>
                <PageTitle title="Live Markets" subtitle="Browse all simulated market schedules" />
                <section className="market-grid all-markets">
                  {markets.map((market) => (
                    <article className="market-card" key={market.id}>
                      <div className="market-accent" style={{ background: market.accent }} />
                      <div className="market-top">
                        <div className="market-logo" style={{ color: market.accent }}>{market.name.slice(0, 1)}</div>
                        <span className={`status ${market.status.toLowerCase()}`}>{market.status}</span>
                      </div>
                      <h3>{market.name}</h3>
                      <div className="market-times"><span>{market.open}</span><i>→</i><span>{market.close}</span></div>
                      <div className="market-result"><span>Last result</span><strong>{market.result}</strong></div>
                      <button className="place-button" onClick={() => setBetModal(market)}>Place Demo Bet</button>
                    </article>
                  ))}
                </section>
              </>
            )}

            {view === 'wallet' && (
              <>
                <PageTitle title="Virtual Wallet" subtitle="Virtual coins only — no real currency" />
                <section className="wallet-grid">
                  <div className="wallet-card">
                    <div className="wallet-card-top"><span>AVAILABLE BALANCE</span><ShieldCheck size={20} /></div>
                    <h2>{points.toLocaleString()} <small>VP</small></h2>
                    <p>Virtual Points</p>
                    <button onClick={() => notify('Demo wallet top-up is disabled')}><Plus size={16} /> Add Demo Points</button>
                  </div>
                  <div className="panel wallet-history">
                    <div className="panel-head"><h2>Point Activity</h2></div>
                    {bets.map((bet) => <div className="activity-row" key={bet.id}><div className="activity-icon"><History size={17} /></div><div><strong>Demo bet placed</strong><span>{bet.market}</span></div><b>-{bet.amount}</b></div>)}
                  </div>
                </section>
              </>
            )}

            {view === 'history' && (
              <>
                <PageTitle title="Bet History" subtitle="All demo participation records" />
                <div className="panel history-table">
                  <table><thead><tr><th>Market</th><th>Type</th><th>Number</th><th>Points</th><th>Status</th></tr></thead>
                    <tbody>{bets.map((bet) => <tr key={bet.id}><td><strong>{bet.market}</strong></td><td>{bet.type}</td><td>{bet.number}</td><td>{bet.amount}</td><td><span className="status upcoming">{bet.result}</span></td></tr>)}</tbody>
                  </table>
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {betModal && (
        <div className="modal-backdrop" onClick={() => setBetModal(null)}>
          <form className="modal" onSubmit={submitBet} onClick={(event) => event.stopPropagation()}>
            <div className="modal-head"><div><p className="eyebrow">VIRTUAL BET</p><h2>{betModal.name}</h2></div><button type="button" className="icon-button" onClick={() => setBetModal(null)}><X size={18} /></button></div>
            <label>Bet Type<select name="type"><option>Jodi</option><option>Single</option><option>Panel</option><option>Pattern</option></select></label>
            <label>Number<input name="number" inputMode="numeric" placeholder="Enter 1–2 digit demo number" /></label>
            <label>Virtual Points<input name="amount" type="number" min="1" max={points} defaultValue="100" /></label>
            <div className="demo-warning"><ShieldCheck size={16} /> This is a simulation. No real money is involved.</div>
            <button className="submit-button" type="submit">Place Demo Bet</button>
          </form>
        </div>
      )}

      {marketModal && (
        <div className="modal-backdrop" onClick={() => setMarketModal(false)}>
          <form className="modal" onSubmit={addMarket} onClick={(event) => event.stopPropagation()}>
            <div className="modal-head"><div><p className="eyebrow">ADMIN</p><h2>Add Demo Market</h2></div><button type="button" className="icon-button" onClick={() => setMarketModal(false)}><X size={18} /></button></div>
            <label>Market Name<input name="name" placeholder="Example: Sunrise King" required /></label>
            <div className="form-row"><label>Open Time<input name="open" type="time" required /></label><label>Close Time<input name="close" type="time" required /></label></div>
            <button className="submit-button" type="submit">Add Market</button>
          </form>
        </div>
      )}
    </div>
  )
}

function StatCard({ icon: Icon, label, value, trend, color }) {
  return <article className="stat-card"><div className="stat-icon" style={{ color, background: `${color}18` }}><Icon size={21} /></div><div><span>{label}</span><strong>{value}</strong><small>{trend}</small></div></article>
}

function PageTitle({ title, subtitle }) {
  return <section className="page-title"><div><p className="eyebrow">MATKA DEMO</p><h1>{title}</h1><p>{subtitle}</p></div></section>
}

function ResultTable() {
  return <div className="table-wrap"><table><thead><tr><th>Market</th><th>Date</th><th>Open</th><th>Close</th><th>Jodi</th></tr></thead><tbody>{resultHistory.map((row) => <tr key={row.market}><td><strong>{row.market}</strong></td><td>{row.date}</td><td>{row.open}</td><td>{row.close}</td><td><b>{row.jodi}</b></td></tr>)}</tbody></table></div>
}

function AdminPanel({ adminTab, setAdminTab, markets, onAddMarket, notify }) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'markets', label: 'Markets', icon: Clock3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
  ]
  return (
    <div className="admin-layout">
      <aside className="admin-subnav">
        <div><p className="eyebrow">CONTROL CENTER</p><h2>Admin Panel</h2></div>
        {tabs.map((tab) => { const Icon = tab.icon; return <button key={tab.id} className={adminTab === tab.id ? 'active' : ''} onClick={() => setAdminTab(tab.id)}><Icon size={18} />{tab.label}</button> })}
      </aside>
      <div className="admin-content">
        {adminTab === 'overview' && (
          <>
            <PageTitle title="Admin Overview" subtitle="Monitor demo application activity" />
            <section className="stat-grid admin-stats">
              <StatCard icon={Users} label="Total Users" value="12,489" trend="+324 this week" color="#8b5cf6" />
              <StatCard icon={BarChart3} label="Active Markets" value={String(markets.length)} trend="4 today" color="#ffb703" />
              <StatCard icon={Trophy} label="Demo Bets" value="1,842" trend="+12.4%" color="#22c55e" />
            </section>
            <div className="panel admin-chart">
              <div className="panel-head"><div><p className="eyebrow">ACTIVITY</p><h2>Weekly Participation</h2></div></div>
              <div className="bar-chart">{[48, 62, 54, 78, 69, 88, 73].map((height, index) => <div key={index}><i style={{ height: `${height}%` }} /><span>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][index]}</span></div>)}</div>
            </div>
          </>
        )}
        {adminTab === 'markets' && (
          <>
            <PageTitle title="Market Management" subtitle="Create and manage demo schedules" />
            <button className="submit-button admin-add" onClick={onAddMarket}><Plus size={17} /> Add Demo Market</button>
            <div className="panel history-table"><table><thead><tr><th>Market</th><th>Open</th><th>Close</th><th>Status</th><th>Action</th></tr></thead><tbody>{markets.map((market) => <tr key={market.id}><td><strong>{market.name}</strong></td><td>{market.open}</td><td>{market.close}</td><td><span className={`status ${market.status.toLowerCase()}`}>{market.status}</span></td><td><button className="table-action" onClick={() => notify(`${market.name} saved`)}>Edit</button></td></tr>)}</tbody></table></div>
          </>
        )}
        {adminTab === 'users' && (
          <>
            <PageTitle title="User Management" subtitle="Review demo member accounts" />
            <div className="panel history-table"><table><thead><tr><th>User</th><th>Joined</th><th>Virtual Points</th><th>Status</th></tr></thead><tbody>{[['Arjun Rao','11 Dec 2026','2,840','Active'],['Neha Patil','10 Dec 2026','1,920','Active'],['Samir Khan','09 Dec 2026','760','Restricted']].map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{i === 3 ? <span className={`status ${cell === 'Active' ? 'open' : 'upcoming'}`}>{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div>
          </>
        )}
        {adminTab === 'announcements' && (
          <>
            <PageTitle title="Announcements" subtitle="Publish in-app demo notifications" />
            <div className="panel announcement-box"><label>Announcement Title<input defaultValue="Holiday schedule update" /></label><label>Message<textarea defaultValue="Demo markets will follow the published schedule for today." /></label><button className="submit-button" onClick={() => notify('Announcement published')}>Publish Announcement</button></div>
          </>
        )}
      </div>
    </div>
  )
}

export default App
