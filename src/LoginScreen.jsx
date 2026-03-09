export function LoginScreen() {
  return (
    <div className="desktop-bg">
      <div className="signin-window" role="dialog" aria-labelledby="signin-title">
        <div className="window-titlebar">
          <div className="title-left">
            <span className="msn-orb" aria-hidden="true">●</span>
            <h1 id="signin-title">Raassenger Messenger Service</h1>
          </div>
          <button className="title-close" aria-label="Close">×</button>
        </div>

        <div className="window-body">
          <aside className="brand-panel" aria-hidden="true">
            <div className="butterfly-logo">
              <span className="wing wing-green" />
              <span className="wing wing-blue" />
            </div>
            <p className="brand-text">raassenger</p>
            <p className="brand-subtext">Where old school chat never logs off.</p>
          </aside>

          <section className="form-panel">
            <p className="welcome-text">Sign in to Raassenger</p>

            <label className="field-label" htmlFor="email">
              Email address:
            </label>
            <input id="email" className="field-input" type="email" defaultValue="user@example.com" />

            <label className="field-label" htmlFor="password">
              Password:
            </label>
            <input id="password" className="field-input" type="password" defaultValue="••••••••" />

            <label className="field-label" htmlFor="status">
              Sign in as:
            </label>
            <select id="status" className="field-input select-input" defaultValue="online">
              <option value="online">Online</option>
              <option value="busy">Busy</option>
              <option value="away">Away</option>
              <option value="appear-offline">Appear Offline</option>
            </select>

            <div className="checkbox-row">
              <input id="remember" type="checkbox" defaultChecked />
              <label htmlFor="remember">Remember me</label>
            </div>

            <div className="link-row">
              <a href="#" onClick={(e) => e.preventDefault()}>
                Forgot your password?
              </a>
            </div>
          </section>
        </div>

        <div className="footer-row">
          <div className="status-strip">
            <span className="status-dot" aria-hidden="true" />
            <span>Service status: Online</span>
          </div>
          <div className="button-row">
            <button className="msn-button secondary">Cancel</button>
            <button className="msn-button primary">Sign In</button>
          </div>
        </div>
      </div>
    </div>
  );
}
