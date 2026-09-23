# Download

UGS Dashboard is built into this fork of Universal G-Code Sender. Installing the fork's build of UGS gives you the Dashboard.

::: warning Nightly builds are experimental
The `nightly` release is rebuilt automatically every time the fork's `master` branch changes, so it always holds the latest work. It is not a tested, stable release. Try it away from a machine that can cause harm, and keep an emergency stop within reach.
:::

## Get the latest build

**[Open the nightly release on GitHub](https://github.com/zanymutt/Universal-G-Code-Sender/releases/tag/nightly)**

Pick the file for your system from the **Assets** list:

| System | Files |
| --- | --- |
| Windows | `ugs-…-x64.exe` or `ugs-…-x64.msi` installer, or `ugs-platform-app-….zip` (portable) |
| macOS | `.dmg` (choose `aarch64` for Apple Silicon, `x64` for Intel) |
| Linux | `.deb`, `.rpm` or `.tar.gz` (choose `x64` or `aarch64`) |

The installers are built automatically and are not each tested by hand. If one type gives you trouble, try another, such as the portable `.zip`, and please [report it](https://github.com/zanymutt/Universal-G-Code-Sender/issues) so it can be fixed.

## Try it without installing

The [live demo](https://zanymutt.github.io/Universal-G-Code-Sender/) runs the Dashboard against a simulated machine in your browser. Nothing connects to real hardware, so it is a safe way to look around and try the layouts.

## Staying up to date

The fork merges the upstream Universal G-Code Sender project into its `master` branch every week, so upstream fixes and features arrive in the nightly build after that.
