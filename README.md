# DHBW Moodle Auto Login

A Tampermonkey userscript that automatically logs you into the DHBW Moodle platform. This script eliminates the need to manually enter your credentials every time the session expires.

## Features

- Automatically selects "Student" login option on the discovery page
- Auto-fills username, password, and organization
- Automatic form submission
- Works on DHBW Moodle login pages

## Prerequisites

- A userscript manager browser extension:
  - [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Firefox, Edge, Safari, Opera)

## Installation

1. Install a userscript manager extension in your browser
2. Fill in the mising fields in the script
3. Add it to you userscript manager

## Configuration

**Important**: You must edit the script to add your credentials before it will work.

Open the script in your userscript manager and modify these constants:

```javascript
const USERNAME = 'username';    // Replace with your DHBW username
const PASSWORD = 'password';    // Replace with your DHBW password
const SCHOOL   = 'dh-karlsruhe.de';  // Change if you're at a different DHBW location
```

## How It Works

1. **Discovery Page**: When you visit the Moodle authentication discovery page, the script automatically clicks the "Student" button
2. **Login Page**: On the login form, it fills in your username, password, and organization, then submits the form

## Security Considerations

**Warning**: This script stores your credentials in plain text within the userscript.

- Only use this on your personal device
- Never share your modified script with others
- Your institution may have policies against automated logins

## Compatibility

- Tested on DHBW Moodle (moodle.dhbw.de)
- Works with Tampermonkey. Other userscript managers might work like Greasemonkey or Violentmonkey

## Troubleshooting

## Disclaimer

This script is not officially affiliated with or endorsed by DHBW. Automated login scripts may violate your institution's terms of service. Use responsibly and in accordance with your institution's policies.

## License

CC BY 4.0

dhbw-moodle-login-tm (c) by Crafter-Y

dhbw-moodle-login-tm is licensed under a
Creative Commons Attribution 4.0 International License.

You should have received a copy of the license along with this
work. If not, see <https://creativecommons.org/licenses/by/4.0/>.