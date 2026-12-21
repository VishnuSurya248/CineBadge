(() => {
    window.cinematicMediaBadges?.destroy?.();

    const ID = "cinematic-media-overlay";
    const STYLE_ID = "cmb-style";

    let timer = null;
    let busy = false;
    let lastSignature = "";

    document.getElementById(ID)?.remove();
    document.getElementById(STYLE_ID)?.remove();
/*
 * NOTE:
 *
 * This script contains several logos encoded as Base64 image data.
 * Because Base64 images significantly increase the JavaScript file size,
 * the logo code has been split into four separate parts:
 *
 *   1. logo_P1.js
 *   2. logo_P2.js
 *   3. logo_P3.js
 *   4. logo_P4.js
 *
 * HOW TO USE:
 *
 * 1. Open all four logo files from this GitHub repository.
 * 2. Copy the complete contents of each file in the correct order (P1 → P2 → P3 → P4).
 * 3. Paste all four parts together at the placeholder below.
 * 4. Make sure all four parts are included before continuing.
 * 5. Copy the complete JavaScript code and paste it into Jellyfin JS Injector.
 *
 * These four files contain the Base64 logo constants required by this script.
 *
 */

// ===== PASTE ALL FOUR LOGO PARTS HERE (P1 → P2 → P3 → P4) =====
	
  const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${ID} {
        position: fixed;
        left: 28px;
        bottom: 105px;
        z-index: 999999;
        width: min(900px, calc(100vw - 56px));
max-width: 900px;
        padding: 15px 21px;
        background:
          linear-gradient(
            120deg,
            rgba(255,255,255,.075),
            rgba(255,255,255,.015)
          ),
          rgba(12,14,18,.38);
        border: 1px solid rgba(255,255,255,.17);
        border-radius: 17px;
        backdrop-filter: blur(16px) saturate(150%);
        -webkit-backdrop-filter: blur(16px) saturate(150%);
        box-shadow:
          0 12px 40px rgba(0,0,0,.32),
          inset 0 1px 0 rgba(255,255,255,.10);
        pointer-events: none;
        opacity: 0;
        visibility: hidden;
        transform: translateY(7px);
        transition:
          opacity .25s ease,
          transform .25s ease,
          visibility .25s;
        font-family: Arial, sans-serif;
      }

      #${ID}.cmb-visible {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }

      #${ID} .cmb-title {
        color: rgba(255,255,255,.96);
        font-size: 15px;
        font-weight: 700;
        margin-bottom: 12px;
        letter-spacing: .25px;
        text-shadow: 0 1px 5px rgba(0,0,0,.35);
      }

      #${ID} .cmb-row {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: nowrap;
    gap: 16px;
    width: max-content;
}

      #${ID} .cmb-logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 30px;
        color: #fff;
        font-size: 14px;
        font-weight: 700;
        line-height: 1;
        white-space: nowrap;
      }

      #${ID} .cmb-logo img {
        display: block;
        object-fit: contain;
        max-width: 100%;
      }

      /* Resolution: plain text, no box */
      #${ID} .cmb-resolution,
      #${ID} .cmb-4k {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 30px;
        min-height: 0;
        margin: 0;
        padding: 0;
        color: #fff;
        background: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        outline: none;
        font-size: 14px;
        font-weight: 700;
        line-height: 1;
      }

      #${ID} .cmb-hdr {
        color: #f4e6c3;
        font-size: 14px;
        font-weight: 700;
        padding: 0;
      }

      #${ID} .cmb-hevc {
        color: #8be0a0;
        font-size: 14px;
        font-weight: 700;
      }

      #${ID} .cmb-avc {
        color: #e5e5e5;
        font-size: 14px;
        font-weight: 700;
      }

      /* Audio logo dimensions */
      #${ID} .cmb-dolby img {
        width: 90px;
        height: 26px;
      }
      
#${ID} .cmb-dolby-normal img {
    width: 120px;
    height: 26px;
    object-fit: contain;
}


      #${ID} .cmb-atmos img {
        width: 118px;
        height: 26px;
      }

      #${ID} .cmb-truehd img {
        width: 100px;
        height: 26px;
      }

      #${ID} .cmb-dts img {
        width: 62px;
        height: 26px;
      }

   #${ID} .cmb-dolby-vision img {
    width: 90px;
    height: 30px;
    object-fit: contain;
    filter: none !important;
    opacity: 1 !important;
    mix-blend-mode: normal !important;
}
      }

      @media (max-width: 600px) {
        #${ID} {
          left: 12px;
          bottom: 90px;
          width: calc(100vw - 24px);
          padding: 12px 14px;
          border-radius: 13px;
        }

        #${ID} .cmb-row {
          gap: 11px;
        }

        #${ID} .cmb-title {
          font-size: 14px;
        }
      }
      
#${ID} .cmb-imax img {
    width: 90px;
    height: 30px;
    object-fit: contain;
    filter: none;
}
/* Custom media badge image dimensions */

#${ID} .cmb-remux img,
#${ID} .cmb-bluray img,
#${ID} .cmb-4k img,
#${ID} .cmb-1080p img,
#${ID} .cmb-720p img,
#${ID} .cmb-hevc img,
#${ID} .cmb-hdr img {
    height: 30px;
    width: auto;
    max-width: 110px;
    object-fit: contain;
    filter: none;
}
.cinematic-media-badges {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: center;
    gap: 12px;
    width: max-content;
    max-width: 100%;
}
    `;

    document.head.appendChild(style);

    const panel = document.createElement("div");
    panel.id = ID;
    panel.innerHTML = `
      <div class="cmb-title" id="cmb-title"></div>
      <div class="cmb-row" id="cmb-logos"></div>
    `;
    document.body.appendChild(panel);

    function addLogo(container, text, className) {
        const el = document.createElement("span");
        el.className = "cmb-logo " + className;

        const imageSources = {
            "cmb-dolby": DOLBY_LOGO,
            "cmb-dolby-normal": DOLBY_NORMAL,
            "cmb-atmos": ATMOS_LOGO,
            "cmb-truehd": TRUEHD_LOGO,
            "cmb-dts": DTS_LOGO,
            "cmb-dolby-vision": DOLBY_VISION_LOGO,
           "cmb-imax": IMAX_LOGO,
          	"cmb-remux": REMUX_LOGO,
    "cmb-bluray": BLURAY_LOGO,
    "cmb-4k": LOGO_4K,
    "cmb-1080p": LOGO_1080P,
    "cmb-720p": LOGO_720P,
    "cmb-hevc": HEVC_LOGO,
    "cmb-hdr": HDR_LOGO
          
 
          
        };

        if (imageSources[className]) {
            const img = document.createElement("img");
            img.alt = text;
            img.src = imageSources[className];
            el.appendChild(img);
        } else {
            el.textContent = text;
        }

        container.appendChild(el);
        return el;
    }

    function getResolution(width, height) {
    width = Number(width) || 0;
    height = Number(height) || 0;

    // 4K
    if (height >= 2000 || (!height && width >= 3800)) {
        return ["4K", "cmb-4k"];
    }

    // 1080P
    if (height >= 1000 || (!height && width >= 1900)) {
        return ["1080P", "cmb-1080p"];
    }

    // 720P
    if (height >= 700 || (!height && width >= 1200)) {
        return ["720P", "cmb-720p"];
    }

    // Other resolutions: display as text
    if (height) {
        return [height + "P", "cmb-resolution"];
    }

    return null;
}
    function getHDR(video) {
        const range = [
            video?.VideoRangeType,
            video?.VideoRange,
            video?.Profile,
            video?.Codec
        ].filter(Boolean).join(" ").toLowerCase();

        if (
            range.includes("dovi") ||
            range.includes("dolby vision") ||
            range.includes("dolbyvision")
        ) {
            return ["Dolby Vision", "cmb-dolby-vision"];
        }

        if (range.includes("hdr10+"))
            return ["HDR10+", "cmb-hdr"];

        if (range.includes("hlg"))
            return ["HLG", "cmb-hdr"];

        if (range.includes("hdr10") || range.includes("hdr"))
            return ["HDR", "cmb-hdr"];

        return null;
    }

    function getVideoCodec(codec) {
        codec = String(codec || "").toLowerCase();

        if (
            ["hevc", "h265", "h.265"].includes(codec) ||
            codec.startsWith("hevc_")
        ) {
            return ["HEVC", "cmb-hevc"];
        }

        if (
            ["h264", "avc", "h.264"].includes(codec) ||
            codec.startsWith("avc")
        ) {
            return ["AVC", "cmb-avc"];
        }

        if (codec === "av1")
    return ["AV1", "cmb-av1"];

        if (codec === "vp9")
            return ["VP9", "cmb-avc"];

        return null;
    }

    

function getAudioBadge(audio) {
    if (!audio) return null;

    const codec = String(audio.Codec || "").toLowerCase();
    const profile = String(audio.Profile || "").toLowerCase();
    const title = String(audio.DisplayTitle || "").toLowerCase();

    const combined = [codec, profile, title].join(" ");

    // Dolby Atmos
    if (combined.includes("atmos")) {
        return ["Dolby Atmos", "cmb-atmos"];
    }

    // Dolby TrueHD
    if (
        codec === "truehd" ||
        combined.includes("truehd")
    ) {
        return ["Dolby TrueHD", "cmb-truehd"];
    }

    // Dolby Digital Plus (E-AC-3 / DD+)
    // Uses DOLBY_LOGO
    if (
        codec === "eac3" ||
        codec === "e-ac-3" ||
        combined.includes("dolby digital plus") ||
        combined.includes("dd+") ||
        combined.includes("ddp")
    ) {
        return ["Dolby Digital Plus", "cmb-dolby"];
    }

    // Normal Dolby Digital (AC-3)
    // Uses DOLBY_NORMAL
    if (
        codec === "ac3" ||
        codec === "ac-3" ||
        combined.includes("dolby digital")
    ) {
        return ["Dolby Digital", "cmb-dolby-normal"];
    }

    // DTS
    if (
        codec === "dts" ||
        codec === "dca" ||
        combined.includes("dts")
    ) {
        return ["DTS", "cmb-dts"];
    }

    return null;
}


    function hidePanel() {
        panel.classList.remove("cmb-visible");
    }

    async function update() {
        if (busy) return;
        busy = true;

        try {
            const api = window.ApiClient;

            if (!api || typeof api.getSessions !== "function") {
                hidePanel();
                lastSignature = "";
                return;
            }

            const sessions = await api.getSessions();

            const session = sessions.find(s =>
                s.NowPlayingItem?.Id &&
                (
                    s.Client === "Jellyfin Web" ||
                    s.DeviceName === "Chrome"
                )
            );

            if (!session) {
                hidePanel();
                lastSignature = "";
                return;
            }

            const state = session.PlayState || {};

            if (state.IsPaused !== true) {
                hidePanel();
                return;
            }

            const item = session.NowPlayingItem;
          
          
            let details = item;



            try {
                if (
                    typeof api.getItem === "function" &&
                    typeof api.getCurrentUserId === "function"
                ) {
                    details = await api.getItem(
                        api.getCurrentUserId(),
                        item.Id
                    ) || item;
                }
            } catch (error) {
                console.warn(
                    "Cinematic overlay: could not load item details.",
                    error
                );
            }

            const sources =
                details.MediaSources ||
                item.MediaSources ||
                [];

            const source = sources.find(s =>
                s.Id === item.MediaSourceId
            ) || sources[0] || {};
          // ==========================================
// SOURCE / RELEASE QUALITY DETECTION
// ==========================================

const sourceMetadata = [
    item.Name,
    item.Overview,
    source.Name,
    source.Path,
    source.Container
].filter(Boolean).join(" ").toLowerCase();

let sourceBadge = null;

if (/\bremux\b|\bbd[\s._-]?remux\b/i.test(sourceMetadata)) {
    sourceBadge = ["REMUX", "cmb-remux"];
} else if (
    /\bblu[\s._-]?ray\b/i.test(sourceMetadata) ||
    /\bbdremux\b/i.test(sourceMetadata)
) {
    sourceBadge = ["Blu-ray", "cmb-bluray"];
}
          
          // IMAX detection
const imaxMetadata = [
    item.Name,
    item.Overview,
    ...(item.Tags || []),
    ...(item.Genres || []),
    details.Name,
    details.Overview,
    ...(details.Tags || []),
    ...(details.Genres || []),
    source.Name,
    source.Path
].filter(Boolean).join(" ");

const isIMAX = /\bIMAX\b/i.test(imaxMetadata);
          

            const streams =
                source.MediaStreams ||
                details.MediaStreams ||
                item.MediaStreams ||
                [];

            const video = streams.find(s =>
                s.Type === "Video"
            );

            const audioStreams = streams.filter(s =>
                s.Type === "Audio"
            );

            const selectedAudioIndex =
                Number(state.AudioStreamIndex);

            const audio = audioStreams.find(s =>
                Number(s.Index) === selectedAudioIndex
            ) || audioStreams[0];

            const signature = [
                item.Id,
                state.AudioStreamIndex,
                video?.Codec,
                video?.Width,
                video?.Height,
                video?.VideoRangeType,
                video?.VideoRange,
                audio?.Index,
                audio?.Codec,
                audio?.Profile,
                audio?.DisplayTitle,
                audio?.Channels
            ].join("|");

            if (
                signature === lastSignature &&
                panel.classList.contains("cmb-visible")
            ) {
                return;
            }
						


            lastSignature = signature;

            const logos = panel.querySelector("#cmb-logos");
            logos.replaceChildren();

            panel.querySelector("#cmb-title").textContent =
                item.Name || "";

            const resolution = getResolution(
                video?.Width || source.Width,
                video?.Height || source.Height
            );

            const hdr = getHDR(video);

            const videoCodec = getVideoCodec(
                video?.Codec || source.VideoCodec
            );

           // ==========================================
// DISPLAY BADGES IN PREFERRED ORDER
// ==========================================

const audioBadge = getAudioBadge(audio);

// 1. Source quality
// 2. Resolution
// 3. Audio format
// 4. Video codec
// 5. HDR / Dolby Vision

[
    sourceBadge,
    resolution,
    audioBadge,
    videoCodec,
    hdr
].forEach(badge => {
    if (badge) {
        addLogo(logos, badge[0], badge[1]);
    }
});

// 6. IMAX
if (isIMAX) {
    addLogo(logos, "IMAX", "cmb-imax");
}
            panel.classList.add("cmb-visible");

        } catch (error) {
            console.error(
                "Cinematic media badge error:",
                error
            );
            hidePanel();

        } finally {
            busy = false;
        }
    }

    timer = setInterval(update, 1000);
    update();

    window.cinematicMediaBadges = {
        destroy() {
            if (timer) {
                clearInterval(timer);
                timer = null;
            }

            panel.remove();
            style.remove();

            delete window.cinematicMediaBadges;
        }
    };
})();
