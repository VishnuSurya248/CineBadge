# 🎬 CineBadge

### A little cinematic touch for Jellyfin.

CineBadge is a simple JavaScript customization for Jellyfin Web that displays media information in a stylish overlay whenever you pause a movie.

It brings the details of your movie closer to the cinema experience, with resolution labels, video codecs, HDR formats and audio logos.

## ✨ Features

- **Resolution:** 4K, 1080P and 720P.
- **Video codecs:** HEVC, AVC, AV1 and VP9.
- **HDR formats:** Dolby Vision, HDR10, HDR10+ and HLG.
- **Audio formats:** Dolby Digital, Dolby Digital Plus, Dolby Atmos and DTS.
- **Cinematic design:** Transparent dark background, subtle blur and gold-inspired styling.
- **Automatic display:** Appears when playback is paused and disappears when playback resumes.

## 🖼️ Preview

Jellyfin jS Injector 

<img width="960" height="540" alt="image" src="https://github.com/user-attachments/assets/1c64c90b-f9f4-4238-9deb-8118eda8752c" />

## Img 1 

<img width="1917" height="1078" alt="Screenshot 2026-11-11 231021" src="https://github.com/user-attachments/assets/620f137a-ce1a-4615-b36e-1317a52253fd" />

## Img2 

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/51015ccf-ec1e-434f-b351-7975b1beab3c" />

## Img 3

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/5a5179e6-8350-47fb-98cb-79bb7ab885cc" />







*Screenshots coming soon.*

## 🚀 Installation

CineBadge works with Jellyfin Web using a JavaScript injection method.

### Requirements

- Jellyfin Media Server
- Jellyfin Web
- Custom JavaScript Injector plugin or another compatible JavaScript injection method

### Steps

1. Open your Jellyfin Web interface.
2. Install and configure a compatible JavaScript injection plugin, such as Custom JavaScript Injector, if available for your setup.
3. Open the plugin's JavaScript configuration.
4. Copy the complete contents of `cinebadge.js`.
5. Paste the code into the JavaScript injection field.
6. Save your configuration.
7. Refresh Jellyfin Web.
8. Play a movie and pause it.

That's it! CineBadge should appear automatically when the required playback information is available.

## ⚙️ How It Works

CineBadge uses Jellyfin's client API to retrieve the current playback session and available media metadata.

It checks the selected video and audio streams, identifies supported formats and generates the corresponding badges.

The overlay automatically updates and manages its visibility according to the playback state.

## 📝 Notes

- This is a personal Jellyfin Web customization.
- It does not modify your original media files.
- Displayed information depends on the metadata available from Jellyfin.
- Compatibility may vary depending on your Jellyfin version, browser and injection method.
- Dolby and DTS are trademarks of their respective owners. Their names and logos are used only to identify media formats.

## ❤️ Enjoy!

Made for movie lovers who enjoy knowing what's playing behind the scenes.

If you like CineBadge, feel free to ⭐ the repository and share your ideas!

---

**Made with JavaScript and a love for movies.** 🎥

