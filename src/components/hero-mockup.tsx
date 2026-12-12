import { Icon, type IconName } from '@/components/icons'
import { site } from '@/config/site'

// Illustration data for the mockup. These are made-up interface values, not product claims.
const weeks = [9, 12, 10, 14, 13, 16, 15, 18]
const stats = [
  { label: 'Shipped this week', value: '18', delta: '+3' },
  { label: 'Median cycle time', value: '2.4d', delta: '−0.3d' },
  { label: 'Goals on track', value: '7 / 9', delta: '+1' },
]
const goals = [
  { name: 'New onboarding flow', progress: 72 },
  { name: 'Faster code reviews', progress: 54 },
  { name: 'Help center refresh', progress: 90 },
]
const nav: { label: string; icon: IconName; active?: boolean }[] = [
  { label: 'Overview', icon: 'chart', active: true },
  { label: 'Goals', icon: 'target' },
  { label: 'Digests', icon: 'mail' },
  { label: 'Alerts', icon: 'bell' },
  { label: 'Team', icon: 'users' },
]

/** An HTML/CSS illustration of the product. Replace it with a real screenshot when you have one. */
export function HeroMockup() {
  const max = Math.max(...weeks)
  return (
    <div
      role="img"
      aria-label={`Illustration of the ${site.name} dashboard: weekly stats, a bar chart of work completed per week and progress on team goals.`}
      className="relative isolate mx-auto w-full max-w-5xl"
    >
      <div
        aria-hidden="true"
        className="absolute -inset-x-8 -top-10 -bottom-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_50%_30%,var(--color-brand-soft),transparent)] blur-2xl"
      />
      <div className="overflow-hidden rounded-2xl border border-border bg-elevated shadow-2xl shadow-black/10 ring-1 ring-black/5 dark:shadow-black/40">
        {/* Window bar */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="size-2.5 rounded-full bg-border" />
          <span className="ml-3 truncate rounded-md bg-surface px-3 py-1 text-xs text-muted">
            app.example.com/overview
          </span>
        </div>

        <div className="grid sm:grid-cols-[11rem_1fr]">
          {/* Sidebar */}
          <div className="hidden border-r border-border bg-surface/60 p-3 sm:block">
            <ul className="space-y-0.5 text-[13px]">
              {nav.map((item) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 ${
                    item.active ? 'bg-brand-soft font-medium text-fg' : 'text-muted'
                  }`}
                >
                  <Icon name={item.icon} className={`size-4 ${item.active ? 'text-brand' : ''}`} />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Main panel */}
          <div className="space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">Weekly overview</p>
                <p className="text-xs text-muted">Product team · Week 49</p>
              </div>
              <span className="rounded-md border border-border px-2 py-1 text-xs text-muted">Last 8 weeks</span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-border p-2.5 sm:p-3">
                  <p className="truncate text-[11px] text-muted sm:text-xs">{stat.label}</p>
                  <p className="mt-1 text-base font-semibold tabular-nums sm:text-xl">{stat.value}</p>
                  <p className="text-[11px] text-muted tabular-nums">{stat.delta} vs last week</p>
                </div>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
              {/* Bar chart: one series, one hue, the current week emphasized */}
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs font-medium">Work items completed per week</p>
                <div className="relative mt-3 h-28">
                  <div className="absolute inset-0 flex flex-col justify-between">
                    {[0, 1, 2, 3].map((line) => (
                      <span key={line} className="border-t border-dashed border-border" />
                    ))}
                  </div>
                  <div className="relative flex h-full items-end gap-[2px] px-1">
                    {weeks.map((value, index) => (
                      <span
                        key={index}
                        className={`flex-1 rounded-t-[4px] ${index === weeks.length - 1 ? 'bg-brand' : 'bg-brand/45'}`}
                        style={{ height: `${(value / max) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between px-1 text-[10px] text-muted tabular-nums">
                  <span>W42</span>
                  <span>W49</span>
                </div>
              </div>

              {/* Goals */}
              <div className="rounded-lg border border-border p-3">
                <p className="text-xs font-medium">Team goals</p>
                <ul className="mt-3 space-y-3">
                  {goals.map((goal) => (
                    <li key={goal.name}>
                      <div className="flex justify-between gap-2 text-[11px]">
                        <span className="truncate">{goal.name}</span>
                        <span className="text-muted tabular-nums">{goal.progress}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-surface">
                        <div className="h-full rounded-full bg-brand" style={{ width: `${goal.progress}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
