# Scorebook

Scorebook finds players worth scouting from your own Football Manager 27 career, on Windows and Apple Silicon Macs. It reads a save or the running game, ranks each player against the others at their position in their own division, and places every division on one ladder. Shortlist a player and it keeps a dated report, so a later reading can show what happened since. You can see each step under **How it scores**.

It never decodes, stores or shows current ability (CA), potential ability (PA), attributes or personality, and never writes to the game or your save.

It reads Football Manager 27 on Steam, builds 27.1.0, 27.1.1 and 27.2.0. What has not yet been tested is listed in the [install guide](https://getscorebook.app/install.html#what-is-not-yet-proven).

## Download and install

Get the installer for macOS (Apple Silicon) or Windows (64-bit Intel or AMD) from [GitHub Releases](https://github.com/jtstothard/scorebook/releases/latest) or the [Scorebook website](https://getscorebook.app). Check the installer against the SHA-256 checksum on the release page.

The installers are not code-signed. Your computer may warn you the first time you open them.

Microsoft Defender flags the previous version, 0.3.0, as `Trojan:Win32/Bearfoos.A!ml` (a machine-learning verdict), including during an in-app update from 0.3.0 to 0.3.1 on Windows 11. A fresh install of 0.3.1, and installing 0.3.1 over 0.3.0 from the website, raised nothing, and scans of 0.3.1 found nothing. I've reported it to Microsoft as a false positive, and its review is still pending. If you're on 0.3.0 on Windows, install 0.3.1 from the website rather than updating in the app. The [install guide](https://getscorebook.app/install.html) has the steps and the details.

- **macOS (Apple Silicon).** Open the disk image, drag Scorebook to Applications, and open it from there. If macOS blocks it, choose **Done**, then go to **System Settings → Privacy & Security** and choose **Open Anyway** for Scorebook. In the confirmation dialog, choose **Open Anyway** again, then authenticate with an administrator’s Touch ID or password.
- **Windows.** Open the installer. If **Open File - Security Warning** appears, choose **Run** to continue. If SmartScreen shows **Windows protected your PC**, choose **More info**, then **Run anyway** if offered. Once installed, open Scorebook from the Start menu.

**Updating.** From 0.2.0, Scorebook tells you when a newer version is out, and **Download and install** in **Settings → Game & updates** installs it (if no update is offered yet, press **Look now** there first). On Windows, from 0.3.0, install 0.3.1 from the website instead (see above). Versions 0.1.0 to 0.1.2 can't update themselves, so install 0.3.1 by hand once, over the copy you have. Your career book and settings are kept.

## Licence and support

Scorebook v0.3.1 is free for personal, non-commercial use under the [end-user licence](LICENSE). Other uses require a separate licence. Copyright © 2026 Jay Stothard. The source code is private.

Scorebook is an independent project and is not affiliated with, endorsed by or sponsored by Sports Interactive or SEGA.

- Website and guides: [getscorebook.app](https://getscorebook.app)
- Community and support: [Discord](https://discord.gg/z4sQn9rGYM)
- Report problems: [GitHub Issues](https://github.com/jtstothard/scorebook/issues)
- Support development: [Ko-fi](https://ko-fi.com/trshpotato)
