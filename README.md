# Android E2E Test Suite

End-to-end tests for Android using [WebdriverIO](https://webdriver.io/) and [Appium](https://appium.io/).

## Prerequisites

- [Node.js](https://nodejs.org/) v18+ (tested with v22.22.0 LTS)
- [Android SDK](https://developer.android.com/studio) with `adb` available on your `PATH`
- A physical Android device or Android emulator

### Device setup

**Physical device:**
1. Enable **Developer Options** on the device (Settings > About Phone > tap Build Number 7 times)
2. Enable **USB Debugging** in Developer Options
3. Connect the device via USB and accept the authorization prompt
4. Verify the device is visible: `adb devices`

**Emulator:**
1. Create a virtual device in Android Studio (AVD Manager) or use the command line
2. Start the emulator, then verify it is visible: `adb devices`

## Installation

1. Install Node.js dependencies:

```bash
npm install
```

WebdriverIO is installed as part of `npm install` in step 1 and runs Appium automatically during tests — no separate Appium server process is needed.

## Configuration

The test configuration lives in `wdio.conf.ts`. By default it targets:

| Setting | Value |
|---|---|
| Device | Pixel 6 |
| Platform | Android 16 |
| Automation engine | UIAutomator2 |
| Browser | Chrome |

Update `deviceName` and `platformVersion` in `wdio.conf.ts` to match your actual device or emulator:

```ts
capabilities: [{
  "appium:deviceName": "Pixel 6",      // change to match your device
  "appium:platformVersion": "16",      // change to match your Android version
  ...
}]
```

To find your device name and Android version:

```bash
adb devices -l           # shows connected devices
adb shell getprop ro.build.version.release   # shows Android version
```

### Environment variables

Create a .env file in the root of the cloned repository. Add the values from the table below with the appropriate values for the sample shop Single-Page App.

| Variable | Description |
|---|---|
| `APP_URL` | Base URL of the application under test |
| `APP_USERNAME` | Test account username |
| `APP_PASSWORD` | Test account password |

## Running tests

Make sure your device is connected (or emulator is running) before executing tests.

```bash
npm run wdio
```

Appium starts automatically as part of the test run — no separate Appium server process is needed.

### Test files

Tests are located in `test/` and follow the pattern `**/*.spec.ts`.

There are three test files currently.

#### findItem.spec.ts

This test is to demonstrate the scroll action on a mobile device. It can be configured to search for a specific item in the shop, and if it's not found, it can keep scrolling down several times until it reaches the `maxScrolls` value. It is currently configured to look for an item that does not exist. 

#### pinchToZoomOnItem.spec.ts

This test will find the first item on the shop, and once it is viewing the image, it will perform a pinch-open gesture on the mobile device. This will cause the scale value of the div to increase, and will compare that it is greater than the initial scale value. 

#### searchNoMatches.spec.ts

This test will populate the search box with a string that will produce no matches, and verify that the appropriate message is shown to the user when there are no products that match.

Each test is configured to sign in, by using the `beforeTest` function, which is defined in the `wdio.conf.ts` file. 

## Troubleshooting

**`adb: command not found`** — Add Android SDK platform-tools to your `PATH`:
```bash
export PATH=$PATH:$HOME/Library/Android/sdk/platform-tools   # macOS
export PATH=$PATH:$HOME/Android/Sdk/platform-tools           # Linux
```

**ChromeDriver version mismatch** — The UIAutomator2 driver downloads ChromeDriver automatically (`chromedriverAutodownload: true`). If it fails, ensure the device has network access or manually place the correct ChromeDriver binary in the Appium driver directory.

**Device not found** — Run `adb devices` to confirm the device is listed and authorized. Unplug and replug the USB cable and re-accept the authorization prompt on the device if needed.
