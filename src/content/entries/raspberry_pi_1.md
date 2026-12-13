---
title: "Raspberry Pi - Setup and Pi-Hole"
description: "an update for 29th October 2026"
date: "2026-10-29"
author: "David L"
topic: "Headless Raspberry Zero W"
tags: [projects, technical, raspberry pi, pi-hole, operating systems, networking, ssh, linux]
---
# Raspberry Pi - Setup and Pi-Hole

This is a technical write-up for the setup of my Raspberry Pi Zero W, with Raspberry Pi OS Lite and Pi-Hole installed.

## OS Install and Setup

Firstly, I needed to flash Raspberry Pi OS Lite (formerly Raspbian) onto the provided SD card from my Pi kit. This was done to remove the need to connect peripherals to access and manage this small computer and instead have it accessed via SSH on my other devices.

At first, I used disk imaging tools like *caligula* (a CLI based disk imaging tool), which should have allowed me to proceed with the setup of the Pi (which it probably could have). However, after failing to setup the WPA supplicant configuration a number of times and trying to diagnose the issue I decided to use the dedicated Raspberry Pi OS installer tool, which allowed me to setup a custom username and password.

This installer also gave me the option to setup Raspberry Pi Connect, and although I said no to that option I may look into seeing what this tool can do in the future.

## WPA Supplicant and SSH

This was relatively simple to setup, following tutorials like [*this one*](https://www.mikekasberg.com/blog/2020/06/19/headless-setup-for-a-raspberry-pi-zero-w.html).

To summarize, you need to firstly configure the Pi to automatically connect to a specified network. This would be simpler and overall faster if the Pi was connected via Ethernet, but lacking easy access to the router and an Ethernet into micro-USB adapter (or other chain of adapters) meant having to use WiFi instead.

In order to have the Pi connect to WiFi on boot, I needed to mount Raspberry Pi OS's boot partition and in its root directory add a wpa_supplicant.conf file with the following contents:

```
country=GB
ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
update_config=1
network={
    ssid="MyWiFiNetwork"
    psk="aVeryStrongPassword"
    key_mgmt=WPA-PSK
}
```

After this, I needed to enable SSH, which was a simple creation of an empty file named 'ssd' in the root directory of the boot partition.

There were some hiccups along the way, primarily with misreading the instructions and placing the respective files in the boot *directory* as opposed to the boot *partition*, which was an error on my end.

With all of this setup carried out, I was ready to insert this SD card into the Pi, which after a few minutes allowed me to SSH into the device and proceed with other setup.

## Pi-Hole Installation

When thinking on what I should use this Pi Zero W for, the first thing I wanted to do was use it as a Pi-Hole and security layer for my home network. Following a curl command to grab the Pi-Hole installer and a quick read of the script, I ran the script.

However, the script broke at first due to an issue with the default terminal setting failing a step and exiting out of the script. This happened even after updating the system using *apt*.

After some research online, I found a GitHub issue which gave me the solution, which was to run the installation script with the environmental variable for *TERM* set for *xterm* instead of its default. After running again the script worked, and I also made sure to set in *.bashrc* to have *TERM=xterm* instead of its default.

I also checked to make sure the network on the Pi was static, which it unfortunately wasn't, so I needed to configure it.

## Static Networking

This was assisted greatly by this [YouTube tutorial](https://www.youtube.com/watch?v=qy1_jV1fgJU).

Firstly, I needed to find my routers IP address, found by running the following command:

```
$ ip r | grep default
```

I also needed to find my currently used DNS server, which is found in the */etc/resolv.conf* file and should be the first name server entry (as I am setting up IP_v2 I don't have any other addresses in the first place). 

Using this IP, I ran *nmtui* to interactively configure the network I want static, which was the sole WiFi network connected to the Pi from my previous setup.

It looks like the following: 

![Screenshot of manual IPv4 settings with address of 192.168.0.123](./images/pi_network_config.png)

As you can see, the IPv4 config uses manual instead of dynamic (default setting), setting the address to *192.168.0.123* as the address of choice. The gateway and one of the DNS servers is set as the previously found DNS name server from */etc/resolv.conf*. I also added the Cloudflare DNS server onto the list too.

After setting these values I needed to navigate to *Ok* and then pressed enter to save changes. I can now exit *nctui* and then reset the systemd service for NetworkManager.

```
$ sudo systemctl restart NetworkManager
```

To check it was working, I ran:

```
$ hostname -I
```

The static IP showed up, even after numerous reboots of the Pi, which means it was setup correctly.

## Next Steps

Now that I have Pi-Hole installed and the Raspberry Pi Zero ready for use, I need to configure the router to make use of the Pi-Hole DNS server.

Afterwards, other tools like WireGuard VPN and a UFW firewall is planned to be setup too. I am curious to see how the Raspberry Pi Zero W handles these tasks due to its limited specs and may plan on also setting up Raspberry Pi Connect too to play around with as well.
