export function Header() {
  return (
    <header className="px-5 pt-10 pb-2 sm:pt-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href="/">
          <h1 className="font-display text-4xl font-800 tracking-tight text-balance sm:text-5xl">
            Metro Sounds
          </h1>
        </a>
        <label className="flex items-center gap-2 text-xs text-ink-secondary">
          Theme
          <select
            defaultValue={document.documentElement.style.colorScheme || "system"}
            onChange={(event) => {
              const theme = event.target.value
              document.documentElement.style.colorScheme = theme === "system" ? "" : theme
              try {
                if (theme === "system") localStorage.removeItem("metro-sounds-theme")
                else localStorage.setItem("metro-sounds-theme", theme)
              } catch { /* The selection still applies to this page. */ }
            }}
            className="border border-rule-light bg-surface px-2 py-2 text-ink focus-visible:outline-2"
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>
      <p className="mt-4 text-base text-ink-secondary text-pretty">
        Railway jingles from around the world
      </p>
      <div className="mt-6 h-1 bg-rule" />
    </header>
  )
}
