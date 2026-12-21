# Big Rigs: Over the Road Racing in a browser

**[Play Big Rigs on rybe.city](https://rybe.city/bigrigs/)**

Click **Start game**, choose **Random Race**, then click inside the game and use the arrow keys. The first download is about 321 MB. Give the black screen a minute.

I got Big Rigs running in a browser. REVERSE!

**This project is source-available. It is not open source.**

The [MIT + NO CLAUDE License](LICENSE) (`LicenseRef-MITNC-1.0`) covers the original launcher code and documentation only. Game files and third-party software are excluded.

**Disclaimer**

Of Course its Vibecoded, do you think im some kind of genius?

## Contributors

- Mothafuckin' Rybe
- Mothafuckin GPT

## Run it locally

Use Node.js 22 or newer, Python 3.10 or newer, and a copy of the Windows game. Run these commands from the repository root.

```sh
python setup.py
python pack.py
node play.mjs
```

If Steam uses a different library, pass the game folder to the packer with `python pack.py "D:/SteamLibrary/steamapps/common/Big Rigs Over the Road Racing/Winner"`.

Open [the local player](http://127.0.0.1:39124/) in Chrome. On Windows, you can also use `Start-Rigs.cmd` after setup. Press Ctrl+C in the server window to stop it.

## How it works

The browser runs the original 32-bit CarZ.exe through [BoxedWine](https://github.com/danoon2/Boxedwine/tree/8cdef0d8538b8b375f25a715672ee3fb381897ca) and Wine 11 with WebGL. I tested the menu, Random Race and acceleration in Chrome.

The setup script downloads the pinned runtime from [BoxedWine](https://www.boxedwine.org/test/) and verifies each file against runtime.json. 

