# Getting started

UGS Dashboard is a web interface that runs on top of Universal G-Code Sender. UGS still handles the controller connection and G-code streaming. The Dashboard is another way to work with it. The regular UGS Platform window and the classic web pendant keep working.

## Open the Dashboard

The Dashboard is served by UGS's built-in pendant web server. With the pendant server running, open:

- On the computer running UGS: `http://localhost:8080/dashboard`
- From another device on your network: `http://<UGS-computer-address>:8080/dashboard`

If you changed the pendant port from 8080, use your port instead.

## Open it automatically at startup

In the UGS Platform window, go to **Options → UGS → Sender Options** and turn on:

- **Auto start pendant on startup**
- **Open dashboard in browser on startup**
- Optionally, **Open without browser UI (Chrome/Edge app mode)** for a window without tabs or an address bar. If a compatible browser isn't found, UGS falls back to your default browser.

<Shot src="/img/ugs-sender-options.webp" alt="The Sender Options page in UGS with Auto start pendant on startup checked, the pendant web port set to 8080, Open dashboard in browser on startup checked, and Open without browser UI (Chrome/Edge app mode) checked." caption="Options → UGS → Sender Options. The pendant web port is 8080 by default." />

For a dedicated machine computer or touchscreen, that means one less step between launching UGS and reaching your control screen.

## Connect to your machine

Use the connection controls at the top of the Dashboard to pick your port, baud rate and firmware, then connect. The wide layout puts machine position and jogging on the left, the working area in the center, and macros and machine controls on the right. On narrow screens the Dashboard switches to tabs for Position, Program and Machine.

::: tip Not ready to connect a machine?
The [live demo](https://zanymutt.github.io/Universal-G-Code-Sender/) runs the Dashboard against a simulated machine in your browser, so you can explore safely first.
:::

## Next steps

- [Set up your workspace](./workspace) for your screen.
- [Save layouts and back them up](./layouts).
- [Learn about the editor, macros and probing](./features).
- [Add plugins](../plugins/).
