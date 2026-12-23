---
title: Fix a problem
description: What MeshDen's messages mean and what to do about each.
---

Find the message or problem below. If nothing here helps, [tell us](#report-a-problem).

## Try these first

These fix most connection problems:

1. Disconnect the companion from your phone and any other computer.
2. Turn the companion off and on.
3. Move it closer, then connect again.

## Bluetooth

### My companion isn't in the list

- Choose **Scan** again, with the companion on and nearby.
- Check that it isn't connected to a phone or another computer. It usually can't be found while it is.
- Check that it runs [Bluetooth companion firmware](/docs/connect/#which-connection-to-use).
- **Windows:** pair it in Windows first. If Windows doesn't list it either, go to **Settings › Bluetooth & devices › Devices** and set **Bluetooth devices discovery** to **Advanced**.
- **Mac:** check that MeshDen is on in **System Settings › Privacy & Security › Bluetooth**.

### "No Bluetooth adapter found. Is Bluetooth turned on?"

Turn Bluetooth on in your system's settings. A desktop computer may not have it built in; a USB Bluetooth adapter adds it. In a virtual machine, connect the adapter to the virtual machine first.

### "The companion refused the connection" or "Insufficient authentication"

The pairing on this computer no longer matches the companion. This happens after its PIN changes or its firmware is reinstalled.

- **Windows:** in **Settings › Bluetooth & devices**, remove the companion. Add it again with its current PIN, then connect in MeshDen.
- **Mac:** in **System Settings › Bluetooth**, forget the companion. Then connect in MeshDen and type the PIN.
- **Linux:** connect in MeshDen and type the PIN when it asks. MeshDen replaces the old pairing.

### "The companion turned that PIN down"

Read the PIN from the companion's screen again, as it can change when the companion restarts. Without a screen, it's 123456 unless you've changed it.

### "The companion was paired without its PIN, so it won't talk"

Turn the companion off and on, then connect again. If your Linux desktop shows its own pairing window, cancel it and use MeshDen's.

### "This device doesn't offer the MeshCore service"

It's either another Bluetooth device, or a radio without Bluetooth companion firmware. Check that you picked the right name.

### "Another app may be holding the link"

Disconnect the companion in the other app, often the MeshCore phone app, then try again.

## USB

### No serial ports found

- Try another cable. Many only charge.
- Choose **Refresh** after plugging the radio in.
- **Windows:** some boards need a USB driver from their maker.

### "Permission denied" on Linux

Your account can't use serial ports yet. On Ubuntu, Debian and Mint, run this, then log out and back in:

```sh
sudo usermod -aG dialout $USER
```

### "The companion opened but didn't answer"

The radio is probably running firmware for another kind of connection. Bluetooth companion firmware doesn't answer over USB. [Connect the way its firmware supports](/docs/connect/#which-connection-to-use), or install USB companion firmware.

## Messages and repeaters

### Reconnecting

MeshDen lost the companion and is trying to get it back. Check that it's on and in range, then choose **Try now**, or wait. You can read your history meanwhile.

### "No answer from" a repeater or room

- It may be out of range or busy. Try again after a minute.
- Log in first, if you haven't.
- A room server doesn't reply to a wrong password, so check that too.

### "The password is right, but it couldn't be saved"

Your computer has no password store that MeshDen can use. Untick **Remember it** to log in without saving. On Linux, saving needs a password store such as GNOME Keyring or KDE Wallet.

### "This companion's firmware is too old for regions"

Regions need companion firmware 1.12 or later. Update the companion, or remove the region from the channel.

## Sharing

These show on the computer that uses another one's radio. The **host** is the computer with the radio. [Share one radio](/docs/share/) has the setup.

### The host isn't in the list

- On the host, check that **Settings › Sharing › Share this companion** is on.
- Choose **Look again**, or type the address its Sharing page shows.
- Guest Wi-Fi often keeps computers apart. Use the main network.
- Over a VPN, the list usually stays empty. [Type the address](/docs/share/#use-it-away-from-home) instead.

### "Couldn't reach the other MeshDen"

- Check that the host is on, awake and running MeshDen.
- **Windows host:** set the network to **Private**. Then check that MeshDen is allowed in **Windows Security › Firewall & network protection › Allow an app through firewall**.
- **Mac:** on either computer, check that MeshDen is on in **System Settings › Privacy & Security › Local Network**.
- **Away from home:** check that the VPN is on at both ends, and that you [paired with the right address](/docs/share/#use-it-away-from-home).

### "That code isn't right"

Check the code on the host. After five wrong tries the host cancels it, so choose **Pair a computer** there for a new one.

### "The two MeshDens are different versions"

Update MeshDen on the computer the message names.

### "This computer isn't paired with the host"

It was removed on the host. Pair it again with a new code.

### "Has a different certificate from the one this computer paired with"

If you reinstalled MeshDen or its system on the host, pair again. If you didn't, another computer may be answering at that address, so don't pair until you know which one.

### "Waiting for a companion"

You've reached the host, but its radio isn't connected. This computer carries on as soon as it is.

## The app

### MeshDen won't open for the first time

Windows and macOS stop apps that aren't signed. [Install MeshDen](/docs/install/) has the steps for each.

### I closed the window, but MeshDen is still running

On Windows and Mac, closing the window keeps MeshDen in the tray or menu bar, so the radio stays connected. To quit, use the menu of its icon there. To change this, turn off **Settings › Connection › Keep running in the tray**.

### "Couldn't check" for updates

MeshDen couldn't reach GitHub. Check your internet connection and try again. Messages don't need the internet, so they keep working.

## Report a problem

Open **Settings › About** and choose **Write email**. That opens an email to us and copies MeshDen's diagnostics, ready to paste in. They hold its version, your system, how the companion is connected and the end of the log. They never include messages, channel keys or passwords.

If MeshDen won't start, write to [meshden@32boroughs.com](mailto:meshden@32boroughs.com). Say which system you're on and what you see.
