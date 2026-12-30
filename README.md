# Spark

The Expo app and its dependencies live in `mobile`. On a fresh checkout,
run `npm.cmd ci --prefix mobile` from the repository root on Windows.

## Start on Windows

From the repository root in PowerShell, run one of these commands.

```powershell
.\start.cmd         # Default Expo startup
.\start.cmd --go    # Expo Go
```

Scan the QR code in the terminal with Expo Go. Press Ctrl+C to stop Metro.

If you're already in `mobile`, use `npx.cmd expo start` or
`npx.cmd expo start --go` in PowerShell. The `.cmd` extension avoids the
PowerShell script restriction. In Command Prompt, macOS, or Linux, run
`npx expo start` or `npx expo start --go` from `mobile`.
