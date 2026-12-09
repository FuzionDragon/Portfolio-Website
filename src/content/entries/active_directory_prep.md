---
title: "Active Directory Lab Preparation"
description: "The preparation required for my Active Directory lab, setup in QEMU / KVM virtualization"
date: "2026-12-09"
author: "David L"
topic: "Active Directory Lab"
tags: [projects, technical, windows, windows 11, windows server, operating systems, networking, ssh, linux, qemu, libvirt, virtio]
---
# Windows Server 2025 and Windows 11 Active Directory Lab Setup

This is the first entry for a series of technical writing on my Active Directory lab project, carried out for the purpose of learning.

This entry will be all about the planning and preparation before installing any of the operating systems and setup.

## Technologies

The key technologies in this project are of course Windows Server 2025 and a Windows 11 client to manage. To simulate a working environment without needing multiple devices and for safer testing I will be using a virtual environment created using QEMU / KVM.

All the system ISO images have also been installed too, including the Virtio ISO image needed to make Windows networking actually work and improve its overall performance.

Regarding QEMU, I already have all the dependencies and packages installed to use Virtual Manager (QEMU / KVM GUI frontend), as I have played around with QEMU before.

To install these packages I am using on Arch Linux, you would run:

```
$ sudo pacman -Syu
$ sudo pacman -S virt-manager qemu-desktop spice-vdagent swtpm dnsmasq
```

These are large packages which contain all the necessary dependencies to set up both virtualized systems. 

Another thing that was needed is to enable Libvirt as a Systemd service for things to work properly. Enabling this service is as simple as running:

```
$ sudo systemctl enable libvirtd.service
$ sudo systemctl start libvirtd.service
```

After running these commands you will need to reboot the host system.

## Virtualized Networking

The first thing I need is to create an isolated virtualized network. This will allow more secure networking between the server and client virtual machines without conflicting with any other virtual machines I may be using.

## Hardware Allocation

I now need to install the server and at least one client system. As both systems will be running simultaneously on one host (that host being my poor laptop), I need to be careful with allocation of system resources. This will be very difficult with both how much storage my host system has free but also how demanding Windows 11 and Server 2025 are. 

I could have eased this constraint by using previous Windows Server versions that support Windows 10 (lower storage requirements), but as Windows 10 is no longer given the latest security updates Windows 11 has I decided to go with the more modern software.

My host system is quite capable and should be able to handle these two virtual machines at the same time while also doing some lighter tasks in the background like looking up guides etc.

The key specs are as follows:
- 4.3GHz 8 Core CPU
- 16GB RAM
- 500GB Storage (currently only ~100GB free)

When it comes to storage, I will need to trim out as much data as I can, although that would be difficult as the system is already very lean (besides a few games which could be uninstalled). 100GB should be enough to install both systems on the disk (if not then I may need to delete some more games unfortunately), however that is only for minimal storage to install them both. Realistically, for Windows 11 I need way more than the absolute minimum of 64GB according to their website if I actually want to use the system (which I may even after finishing this lab project). This issue is also applicable to Windows Server, even if I plan on installing the Server Core variant, as I would need some legroom to comfortably make use of this system.

On the other hand, my host system has a good amount of memory to work with as well as having a multicore CPU to allocate cores into. If it weren't for these system specs this project would have been impossible to do, unless I brought dedicated hardware.

With those host system specs in mind here are the initially planned configurations for these two systems (including some notes on what my host system can use):

### Windows 11
- 1 Socket, 3 Cores, 1 Threads
- 4GB RAM
- 70GB Storage (qcow2 and virtio)

### Windows Server 2025
- 1 Socket, 1 Cores, 1 Threads
- 4GB RAM
- 40GB Storage (qcow2 and virtio)

### Arch Linux Host (Remaining Resources)
- 1 Socket, 4 Cores
- 8GB RAM
- Remaining Storage Not Significant

The primary issue is storage at the moment, as the server and user VMs take up 120GB of total storage. This will require some consideration on what needs deleting from my system (bad timing considering I want to play Path of Exile 2 this week). As I am likely to keep the Windows 11 VM, I am going to allocate it a bit more storage to make it usable in the future. However, as the system volumes are going to be using QCOW2, the expansion and shrinking of these volumes can be adjusted easily should the need arise. 

Regarding the CPU configurations, the total allocation of cores are about half of what my CPU has, giving Windows 11 and Windows Server a split of 3 to 1 due to how demanding 11 is. Memory follows the same rationale, allocating half of my total memory between the host and the two VMs, but this time evenly split between server and 11.

Like mentioned earlier, I would prefer having these virtual machines run in the background while I do other tasks on the host system, so leaving 4 CPU cores (or 8 threads) and 4GB memory is enough to reasonably use.

When it comes to why I chose to set thread count as 1 per core, after some research into what it best I found that it is often better to keep the topology as one thread per CPU core. In the past I usually set thread count to 2 on all of my Windows VMs, so this project will also be used to partially test if it makes a difference to performance.

## Next Steps

With all this planning my progression should be quite simple when it comes to start up, however with how long Windows 11 takes to install and the need to do both installations one after the other this will take some time. Although I could do both installations simultaneously, for assurance of correctness it is better to do them one at a time.

However, before all that I need to first set up an isolated virtual network that allows communication between all VMs running on it. This will ensure that both systems can communicate with each other, but not with the host.

After both VMs are installed and attached to this network they need to be configured further to allow communication with one another within their own settings.
