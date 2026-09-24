# Editing, macros & probing

## The G-code editor

Put the 3D toolpath next to the editor to see the code and the cut together. Inspect the program and edit it without losing your view of the job.

The editor has a **Run from here** workflow: select a starting line, confirm it, then press **Start** when you're ready to begin.

## Previewing a job

The toolpath viewer can play a job back before you run it. Turn on **Simulate** to get playback controls, including speeds from 1× to 1000×, a slider to scrub through the job, and a readout of the current line and time. The simulated tool position is shown in the corner while it plays.

<Shot src="/img/simulation.webp" alt="The toolpath viewer in simulate mode, with playback controls and a slider below the path, and the matching line highlighted in the editor underneath." caption="Simulate plays the job back while the matching line is highlighted in the editor." />

**Order** colors the path from start to end, so you can check the cutting order at a glance.

<Shot src="/img/toolpath-order.webp" alt="A toolpath colored from blue at the start to red at the end, with a start-to-end color key in the corner." caption="Order colors the toolpath from start to end." />

## Macros

The Dashboard uses UGS's own macros, so the macros you already have in UGS appear here, and anything you create here is available in UGS too. The Dashboard adds extra settings on top of each macro: a **button color**, an **icon**, and the **order** the buttons appear in, so the actions you use most are easy to spot.

Create and edit macros in a dedicated editor with syntax highlighting, descriptions, and shortcuts for inserting UGS macro expressions such as machine and work coordinates, prompts and keypresses. You can reorder macros, export a single macro or the whole list, and import a saved list.

<Shot src="/img/macro-editor.webp" alt="The macro editor: a list of macros on the left, and on the right the name, description and G-code fields, macro expression buttons, a button color picker and an icon picker." caption="The macro editor." />

## Files

Open files from your UGS workspace, search across its folders, and sort by name or modification time. **Save As** lets you browse folders, create a new one and see existing filenames before you save. Open and Save As remember the last workspace folder you used.

## Probing

The Probe panel includes Z touch-off, X/Y surface probing and center-finding, with a diagram and controls for feed rates, travel, retract, probe diameter and plate thickness. There is also a **Clamp to soft limits** switch. Which operations are available depends on your controller and setup.

<Shot src="/img/probe-panel.webp" alt="The Probe panel set to Z: buttons for single-surface and center-finding probes, a diagram of the tool above the material, and fields for probe feed, travel, retract, probe diameter and touch plate thickness." caption="The Probe panel, set up for a Z touch-off." />

::: warning Check before you probe
Probing moves the machine. Confirm the probe is connected and the travel distances are safe before you start. The panel reminds you that the machine must be connected and idle to probe.
:::
