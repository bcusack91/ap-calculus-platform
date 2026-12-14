"""Generate the primary-rainbow lesson figure (two panels) as one theme-safe SVG.

Panel A: one spherical drop. White sunlight enters (refraction), reflects once off the
back (partial reflection, not TIR) and leaves (refraction). Ray geometry is exact
for the minimum-deviation ray; the red/violet split inside the drop is exaggerated
(drawn with n = 1.331 and n = 1.40) so it is visible.
Panel B: observer with the sun behind them. Drops 42 deg (red) and 40 deg (violet)
from the antisolar line, drawn at true angles.
"""
import math, json, sys

def deg(x): return math.radians(x)
def f(v): return f"{v:.1f}"

parts = []
add = parts.append

W, H = 680, 340
add(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" font-family="system-ui, sans-serif">')
add('<defs><marker id="rbArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>')

# ── Panel A: one drop ─────────────────────────────────────────────
cx, cy, R = 150.0, 145.0, 78.0
i = 59.5  # incidence angle of the rainbow (minimum-deviation) ray for water
P1 = (cx - R * math.cos(deg(i)), cy - R * math.sin(deg(i)))
phi1 = 180 + i
add(f'<text x="14" y="22" font-size="13" font-weight="600" fill="currentColor">A. Inside one raindrop</text>')
add(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(R)}" fill="none" stroke="currentColor" stroke-width="1.8"/>')
# incoming white ray
add(f'<line x1="14" y1="{f(P1[1])}" x2="{f(P1[0])}" y2="{f(P1[1])}" stroke="currentColor" stroke-width="2.2" marker-end="url(#rbArrow)"/>')
add(f'<text x="14" y="{f(P1[1]-8)}" font-size="11" fill="currentColor">sunlight (white)</text>')

def color_path(n, cls, exit_len):
    r = math.degrees(math.asin(math.sin(deg(i)) / n))
    phi2 = phi1 + (180 - 2 * r)
    phi3 = phi2 + (180 - 2 * r)
    P2 = (cx + R * math.cos(deg(phi2)), cy + R * math.sin(deg(phi2)))
    P3 = (cx + R * math.cos(deg(phi3)), cy + R * math.sin(deg(phi3)))
    D = 180 + 2 * i - 4 * r
    ex = (P3[0] + exit_len * math.cos(deg(D)), P3[1] + exit_len * math.sin(deg(D)))
    add(f'<g class="{cls}"><polyline points="{f(P1[0])},{f(P1[1])} {f(P2[0])},{f(P2[1])} {f(P3[0])},{f(P3[1])}" fill="none" stroke="currentColor" stroke-width="2"/>'
        f'<line x1="{f(P3[0])}" y1="{f(P3[1])}" x2="{f(ex[0])}" y2="{f(ex[1])}" stroke="currentColor" stroke-width="2" marker-end="url(#rbArrow)"/></g>')
    return P2, P3, ex, 180 - D

P2r, P3r, exr, angr = color_path(1.331, 'fig-accent-2', 95)
P2v, P3v, exv, angv = color_path(1.40, 'fig-accent', 95)
add(f'<text x="{f(exr[0]+10)}" y="{f(exr[1]+8)}" font-size="11" class="fig-accent-2" fill="currentColor" text-anchor="start">red</text>')
add(f'<text x="{f(exv[0]-6)}" y="{f(exv[1]+4)}" font-size="11" class="fig-accent" fill="currentColor" text-anchor="end">violet</text>')
# step markers
def step(x, y, num, label, anchor='start', dx=10, dy=4):
    add(f'<circle cx="{f(x)}" cy="{f(y)}" r="3" fill="currentColor"/>')
    add(f'<text x="{f(x+dx)}" y="{f(y+dy)}" font-size="11" fill="currentColor" text-anchor="{anchor}">{num} {label}</text>')
step(P1[0], P1[1], '1', 'refraction in', anchor='start', dx=-4, dy=-10)
step(P2r[0], P2r[1], '2', 'reflection', anchor='start', dx=8, dy=-2)
add(f'<text x="{f(P2r[0]+8)}" y="{f(P2r[1]+12)}" font-size="11" fill="currentColor">off the back</text>')
add(f'<text x="{f(P2r[0]+8)}" y="{f(P2r[1]+26)}" font-size="11" fill="currentColor">(partial)</text>')
step(P3r[0], P3r[1], '3', 'refraction out', anchor='start', dx=10, dy=14)
add(f'<text x="14" y="{H-12}" font-size="10" class="fig-muted" fill="currentColor">Color spread inside the drop exaggerated.</text>')

# divider
add(f'<line x1="318" y1="14" x2="318" y2="{H-14}" class="fig-muted" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4"/>')

# ── Panel B: viewing geometry ─────────────────────────────────────
add(f'<text x="332" y="22" font-size="13" font-weight="600" fill="currentColor">B. Why red is on the outside</text>')
groundY = 288.0
E = (395.0, 258.0)  # eye
alpha = 12.0
L = 250.0
a = (math.cos(deg(alpha)), math.sin(deg(alpha)))
add(f'<line x1="326" y1="{f(groundY)}" x2="672" y2="{f(groundY)}" stroke="currentColor" stroke-width="1.5"/>')
# observer: stick figure, eye at E, facing right
add(f'<g stroke="currentColor" stroke-width="1.8" fill="none"><circle cx="{f(E[0]-3)}" cy="{f(E[1])}" r="6"/>'
    f'<line x1="{f(E[0]-3)}" y1="{f(E[1]+6)}" x2="{f(E[0]-3)}" y2="{f(groundY-14)}"/>'
    f'<line x1="{f(E[0]-3)}" y1="{f(groundY-14)}" x2="{f(E[0]-10)}" y2="{f(groundY)}"/>'
    f'<line x1="{f(E[0]-3)}" y1="{f(groundY-14)}" x2="{f(E[0]+4)}" y2="{f(groundY)}"/>'
    f'<line x1="{f(E[0]-12)}" y1="{f(E[1]+14)}" x2="{f(E[0]+6)}" y2="{f(E[1]+14)}"/></g>')
add(f'<text x="{f(E[0]-3)}" y="{f(groundY+16)}" font-size="11" fill="currentColor" text-anchor="middle">observer</text>')
# sun behind the observer, up-left along the reversed sunlight direction
S = (E[0] - 62 * a[0], E[1] - 62 * a[1] - 0)
sx, sy = 352.0, 0.0
sy = (E[1] + L * math.sin(deg(alpha - 41.0))) - (E[0] + L * math.cos(deg(alpha - 41.0)) - sx) * math.tan(deg(alpha))
add(f'<g class="fig-muted" stroke="currentColor" stroke-width="1.5"><circle cx="{f(sx)}" cy="{f(sy)}" r="11" fill="none"/>' +
    ''.join(f'<line x1="{f(sx+15*math.cos(deg(t)))}" y1="{f(sy+15*math.sin(deg(t)))}" x2="{f(sx+20*math.cos(deg(t)))}" y2="{f(sy+20*math.sin(deg(t)))}"/>' for t in range(0, 360, 45)) +
    '</g>')
add(f'<text x="{f(sx)}" y="{f(sy+36)}" font-size="11" fill="currentColor" text-anchor="middle">Sun, behind</text>')
add(f'<text x="{f(sx)}" y="{f(sy+49)}" font-size="11" fill="currentColor" text-anchor="middle">the observer</text>')
# antisolar line through the eye (parallel to sunlight)
anti_end = (E[0] + 250 * a[0], E[1] + 250 * a[1])
# clip at the ground
t_ground = (groundY - E[1]) / a[1]
anti_end = (E[0] + t_ground * a[0], groundY)
add(f'<line x1="{f(E[0])}" y1="{f(E[1])}" x2="{f(anti_end[0])}" y2="{f(anti_end[1])}" class="fig-muted" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4"/>')
add(f'<text x="{f(anti_end[0]+6)}" y="{f(anti_end[1]-6)}" font-size="10" class="fig-muted" fill="currentColor">antisolar line</text>')


def drop_at(theta, cls, label, label_dx, label_dy, anchor):
    ang = alpha - theta  # rotate antisolar direction upward by theta
    Dp = (E[0] + L * math.cos(deg(ang)), E[1] + L * math.sin(deg(ang)))
    # sunlight to the drop (parallel rays from the sun's side)
    start_x = 366.0
    s = (Dp[0] - start_x) / a[0]
    st = (start_x, Dp[1] - s * a[1])
    add(f'<line x1="{f(st[0])}" y1="{f(st[1])}" x2="{f(Dp[0]-5*a[0])}" y2="{f(Dp[1]-5*a[1])}" class="fig-muted" stroke="currentColor" stroke-width="1.1"/>')
    add(f'<g class="{cls}"><circle cx="{f(Dp[0])}" cy="{f(Dp[1])}" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/>'
        f'<line x1="{f(Dp[0]-4*math.cos(deg(ang)))}" y1="{f(Dp[1]-4*math.sin(deg(ang)))}" x2="{f(E[0]+12*math.cos(deg(ang)))}" y2="{f(E[1]+12*math.sin(deg(ang)))}" stroke="currentColor" stroke-width="1.8" marker-end="url(#rbArrow)"/>'
        f'<text x="{f(Dp[0]+label_dx)}" y="{f(Dp[1]+label_dy)}" font-size="11" fill="currentColor" text-anchor="{anchor}">{label}</text></g>')
    return Dp, ang

Dr, angR = drop_at(42.0, 'fig-accent-2', 'red, 42°', -4, -12, 'end')
Dv, angV = drop_at(40.0, 'fig-accent', 'violet, 40°', -16, 26, 'start')
# angle arc at the eye from the antisolar line up to the red line of sight
rA = 70.0
x1, y1 = E[0] + rA * math.cos(deg(alpha)), E[1] + rA * math.sin(deg(alpha))
x2, y2 = E[0] + rA * math.cos(deg(angR)), E[1] + rA * math.sin(deg(angR))
add(f'<path d="M{f(x1)},{f(y1)} A{f(rA)},{f(rA)} 0 0 0 {f(x2)},{f(y2)}" fill="none" stroke="currentColor" stroke-width="1.2"/>')
mid = (alpha + angR) / 2
add(f'<text x="{f(E[0] + (rA+8)*math.cos(deg(mid)))}" y="{f(E[1] + (rA+8)*math.sin(deg(mid)) + 4)}" font-size="11" fill="currentColor">42°</text>')
add(f'<text x="332" y="{H-12}" font-size="10" class="fig-muted" fill="currentColor">Higher drops send red to the eye, lower drops send violet.</text>')

add('</svg>')
svg = ''.join(parts)
open(sys.argv[1], 'w').write(svg)
print(len(svg), 'chars; panel A exit angles', round(angr, 1), round(angv, 1))
