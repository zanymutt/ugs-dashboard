# On any screen

The same Dashboard runs on a laptop, a tablet and a phone. It adapts to the width it has, and you can lock a layout in from the **Layout** button (see [Your workspace](./workspace#screen-layout)).

## Laptop and desktop

On a wide screen the Dashboard shows three columns: position and jogging on the left, your panes in the center, and macros, spindle, overrides and machine controls on the right.

<Shot src="/img/dashboard-overview.webp" alt="The Dashboard on a 15.6 inch laptop screen." caption="A 15.6 inch, 1920 × 1080 screen." />

## Small tablet

On a small tablet the Dashboard keeps the essentials in view. Held sideways, position and jogging stay on the left and tabs switch between **Program** and **Machine / Macros**. Held upright, a compact strip along the top shows X, Y and Z, and the tabs become **Position / Jog**, **Program** and **Machine / Macros**.

<Shot src="/img/tablet-landscape.webp" alt="An 8.7 inch tablet held sideways, showing the position readouts and jog pad on the left, and the toolpath beside the G-code editor." caption="An 8.7 inch tablet held sideways: controls on the left and two panes beside them." />

Held upright, the panes stack. Choose what each pane shows, just as on a large screen.

<div class="shot-grid">

<Shot src="/img/tablet-portrait-three-panes.webp" alt="A tablet held upright with the toolpath and the G-code editor side by side above a console." caption="Toolpath and editor side by side, console below" />

<Shot src="/img/tablet-portrait-visedit.webp" alt="A tablet held upright with the toolpath above and the G-code editor below." caption="Toolpath and editor" />

<Shot src="/img/tablet-portrait-visconsole.webp" alt="A tablet held upright with the toolpath in simulation above and the console below." caption="Toolpath and console" />

</div>

A single pane can also take the whole screen, which is handy for reading and editing G-code.

<Shot narrow src="/img/tablet-portrait-editor.webp" alt="A tablet held upright with the G-code editor filling the screen." caption="The editor filling the screen." />

## Phone

On a phone the Dashboard uses one tab at a time: **Position / Jog**, **Program** and **Machine / Macros**, with **Show console** alongside. The controls stay large enough to use by touch.

<div class="shot-grid">

<Shot src="/img/phone-position-jog.webp" alt="A phone showing position readouts, the jog pad and step sizes." caption="Position / Jog" />

<Shot src="/img/phone-program.webp" alt="A phone showing the toolpath above the G-code editor." caption="Program" />

<Shot src="/img/phone-machine.webp" alt="A phone showing the toolbox, macros, spindle and coolant controls." caption="Machine / Macros" />

</div>

## Connecting from another device

Open the Dashboard from any device on your network at `http://<UGS-computer-address>:8080/dashboard`, and connect to your machine from the controls at the top.

<Shot src="/img/tablet-connected.webp" alt="The Dashboard before connecting: a connection bar across the top with a firmware menu set to FluidNC, host and port fields and a Connect button." caption="The Dashboard before connecting. The connection bar at the top is set up for a FluidNC machine over the network." />

::: tip Different layouts per device
Layouts are saved separately in each browser, so your phone, tablet and desktop can each keep their own. See [Saved layouts & backup](./layouts).
:::
