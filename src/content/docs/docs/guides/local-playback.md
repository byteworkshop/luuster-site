---
title: Playback on this device
description: Understand the difference between remote control and Luuster acting as a local player.
---

Remote control and local playback are separate capabilities.

## Remote control

In controller mode, Luuster sends commands to an existing Music Assistant player such as a network speaker, browser player, or another application. The audio does not pass through the Luuster device.

## Local playback

The project contains mobile and desktop playback foundations, but local playback still requires integration and hardening before it should be documented as a stable feature. The intended result is for the Luuster device to become an addressable Music Assistant player.

## Sendspin direction

A platform-agnostic Dart Sendspin client is being developed separately. Its future integration is intended to support synchronized player behavior while keeping transport and audio-engine concerns cleanly separated.
