#!/usr/bin/env node
// The oracle's front door. It only greets you for now; the prophecies are the plan's to build.

export function greeting(): string {
  return "The Sock Oracle stirs. Bring it your laundry, and it will bring you mathematics.";
}

if (import.meta.main) {
  console.log(greeting());
}
