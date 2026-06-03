document.addEventListener("DOMContentLoaded", () => {
  try {
    const params = new URLSearchParams(location.search);
    const client = new StreamerbotClient({
      host: params.get("host") || "127.0.0.1",
      port: parseInt(params.get("port") || 8080, 10),
      endpoint: params.get("endpoint") || "/",
      password: params.get("password") || "",
      autoReconnect: true,
      immediate: true,
      onConnect: async () => {
        console.log("✅ Streamer.bot verbunden!");

        try {
          const followRes = await client.getGlobal(
            "lastFollowerNameObsLiveGlobalVar",
            true,
          );

          if (followRes?.variable?.value) {
            followLastName = followRes.variable.value;
            applyMarquee(lastFollowNameSpan, followLastName);
          }
        } catch (err) {
          console.warn("⚠️ Follower Global nicht geladen:", err);
        }

        try {
          const subRes = await client.getGlobal(
            "lastSubscriptionsNameObsLiveGlobalVar",
            true,
          );

          if (subRes?.variable?.value) {
            subLastName = subRes.variable.value;
            applyMarquee(lastSubNameSpan, subLastName);
          }
        } catch (err) {
          console.warn("⚠️ Sub Global nicht geladen:", err);
        }

        try {
          const donationRes = await client.getGlobal(
            "lastDonationNameObsLiveGlobalVar",
            true,
          );

          if (donationRes?.variable?.value) {
            donationLastName = donationRes.variable.value;
            applyMarquee(lastDonationNameSpan, donationLastName);
          }
        } catch (err) {
          console.warn("⚠️ Donation Global nicht geladen:", err);
        }
      },
      onDisconnect: () => {
        console.warn("⚠️ Streamer.bot getrennt - versuche Reconnect...");
      },
      onError: () => {
        console.error("❌ Streamer.bot Verbindungsfehler!");
      },
    });

    client.on("Obs.Connected", (data) => {
      if (!data) return;
      console.log("✅ OBS Studio verbunden!", data);
    });

    client.on("Obs.Disconnected", (data) => {
      if (!data) return;

      console.warn("⚠️ OBS Studio getrennt!", data);
    });

    client.on("Obs.SceneChanged", (data) => {
      if (!data) return;

      console.log("🎬 OBS Szene gewechselt:", data);

      const liveSceneName = "Live";

      if (data.sceneName && data.sceneName !== liveSceneName) {
        console.log(
          "▶️ Live-Szene verlassen – Overlay kann ausgeblendet werden.",
        );
      }
    });

    client.on("Obs.StreamingStarted", (data) => {
      if (!data) return;
      console.log("🔴 Stream gestartet (LIVE)!", data);
    });

    client.on("Obs.StreamingStopped", (data) => {
      if (!data) return;
      console.log("⬛ Stream beendet!", data);
    });

    client.on("Obs.RecordingStarted", (data) => {
      if (!data) return;
      console.log("⏺️ OBS Aufnahme gestartet!", data);
    });

    client.on("Obs.RecordingStopped", (data) => {
      if (!data) return;
      console.log("⏹️ OBS Aufnahme beendet!", data);
    });

    client.on("Obs.Event", (data) => {
      if (!data) return;
      console.log("📡 OBS Event:", data);
    });

    let followLastName = null || "";
    let subLastName = null || "";
    let donationLastName = null || "";

    client.on("Misc.GlobalVariableUpdated", (data) => {
      if (!data || !data.name) return;

      if (data.name === "lastFollowerNameObsLiveGlobalVar") {
        followLastName = data.newValue;
        applyMarquee(lastFollowNameSpan, followLastName);
      }

      if (data.name === "lastSubscriptionsNameObsLiveGlobalVar") {
        subLastName = data.newValue;
        applyMarquee(lastSubNameSpan, subLastName);
      }

      if (data.name === "lastDonationNameObsLiveGlobalVar") {
        donationLastName = data.newValue;
        applyMarquee(lastDonationNameSpan, donationLastName);
      }
    });

    const html = document.documentElement;
    const body = document.body;

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const none = "none";
    const def = "default";

    (function bodyToken() {
      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((event) => {
        if (!event) return;
        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold.trim()) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          WebkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }
    })();

    const diamond = "#";
    const get = (id) =>
      document.getElementById(id) || document.querySelector(diamond + id);

    const obsOverlayFollowDiv = get("obsOverlayFollowContainerId");
    const obsOverlayFollowVideo = get("obsOverlayFollowVideoId");
    const obsOverlaySubDiv = get("obsOverlaySubContainerId");
    const obsOverlaySubVideo = get("obsOverlaySubVideoId");
    const obsOverlayDonateDiv = get("obsOverlayDonateContainerId");
    const obsOverlayDonateVideo = get("obsOverlayDonateVideoId");
    const lastFollowNameDiv = get("lastFollowNameContainerId");
    const lastFollowNameSpan = get("lastFollowNameSpanId");
    const lastSubNameDiv = get("lastSubNameContianerId");
    const lastSubNameSpan = get("lastSubNameSpanId");
    const lastDonationNameDiv = get("lastDonationNameContainerId");
    const lastDonationNameSpan = get("lastDonationNameSpanId");

    (function elementHtmlToken() {
      const elementArray = [
        obsOverlayFollowDiv,
        obsOverlayFollowVideo,
        obsOverlaySubDiv,
        obsOverlaySubVideo,
        obsOverlayDonateDiv,
        obsOverlayDonateVideo,
        lastFollowNameDiv,
        lastFollowNameSpan,
        lastSubNameDiv,
        lastSubNameSpan,
        lastDonationNameDiv,
        lastDonationNameSpan,
      ];
      const eventArray = [copy, dragstart, keydown, select];

      elementArray.forEach((element) => {
        if (!element) return;
        eventArray.forEach((event) => {
          if (!event) return;
          element.addEventListener(event, (e) => e.preventDefault());
        });
      });

      elementArray.filter(Boolean).forEach((element) => {
        if (!element) return;
        if (robotoBold.trim()) {
          Object.assign(element.style, {
            fontFamily: robotoBold,
            WebkitUserSelect: none,
            userSelect: none,
            cursor: def,
            pointerEvents: none,
          });
        }
      });
    })();

    (function obsOverlayToken() {
      if (obsOverlayFollowDiv && obsOverlayFollowVideo) {
        if (!obsOverlayFollowVideo.src || obsOverlayFollowVideo.error) {
          obsOverlayFollowVideo.src =
            "Video Ordner/Iridos-overlay-latestfollower2.webm";
        }
        obsOverlayFollowVideo.play().catch((warn) => {
          console.warn(
            "⚠️ Video Autoplay blockiert (nur Browser, nicht OBS):",
            warn,
          );
        });
      }

      if (obsOverlaySubDiv && obsOverlaySubVideo) {
        if (!obsOverlaySubVideo.src || obsOverlaySubVideo.error) {
          obsOverlaySubVideo.src =
            "Video Ordner/Iridos-overlay-latestsubscriber2.webm";
        }
        obsOverlaySubVideo.play().catch((warn) => {
          console.warn(
            "⚠️ Video Autoplay blockiert (nur Browser, nicht OBS):",
            warn,
          );
        });
      }

      if (obsOverlayDonateDiv && obsOverlayDonateVideo) {
        if (!obsOverlayDonateVideo.src || obsOverlayDonateVideo.error) {
          obsOverlayDonateVideo.src =
            "Video Ordner/Iridos-overlay-latestdonation2.webm";
        }
        obsOverlayDonateVideo.play().catch((warn) => {
          console.warn(
            "⚠️ Video Autoplay blockiert (nur Browser, nicht OBS):",
            warn,
          );
        });
      }
    })();

    (function textClearToken() {
      const elementArray = [
        lastFollowNameSpan,
        lastSubNameSpan,
        lastDonationNameSpan,
      ];

      const clear = "";

      elementArray.forEach((element) => {
        if (!element) return;
        element.innerText = clear;
      });
    })();

    function textObsOverlayToken() {
      const lastFollowName = followLastName;
      const lastSubName = subLastName;
      const lastDonationName = donationLastName;

      if (lastFollowNameDiv && lastFollowNameSpan) {
        lastFollowNameSpan.textContent = lastFollowName;
      }
      if (lastSubNameDiv && lastSubNameSpan) {
        lastSubNameSpan.textContent = lastSubName;
      }
      if (lastDonationNameDiv && lastDonationNameSpan) {
        lastDonationNameSpan.textContent = lastDonationName;
      }
    }

    function applyMarquee(element, text) {
      if (!element) return;
      if (!text || !text.trim()) return;

      const existingMarquee = element.querySelector("marquee");
      if (existingMarquee) {
        element.textContent = existingMarquee.textContent;
      }

      const finalText = text.trim();
      element.textContent = "";

      const marquee = document.createElement("marquee");
      marquee.textContent = finalText;
      marquee.setAttribute("behavior", "scroll");
      marquee.setAttribute("direction", "left");
      marquee.setAttribute("scrollamount", "3");

      [copy, dragstart, keydown, select].forEach((event) => {
        if (!event) return;

        marquee.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold.trim()) {
        Object.assign(marquee.style, {
          fontFamily: robotoBold,
          width: "100%",
          WebkitUserSelect: none,
          userSelect: none,
          cursor: def,
          pointerEvents: none,
        });
      }

      element.appendChild(marquee);
      element._marquee = marquee;
    }

    function textScrollLeftToken() {
      const elementArray = [
        { el: lastFollowNameSpan, val: followLastName },
        { el: lastSubNameSpan, val: subLastName },
        { el: lastDonationNameSpan, val: donationLastName },
      ];

      elementArray.forEach(({ el, val }) => {
        if (!el) return;
        applyMarquee(el, val);
      });
    }

    let breatheBlur = 10;
    let breatheDirection = 1;

    function randomColorFilterToken() {
      const rOne = Math.floor(Math.random() * 256);
      const gOne = Math.floor(Math.random() * 256);
      const bOne = Math.floor(Math.random() * 256);

      const rTwo = Math.floor(Math.random() * 256);
      const gTwo = Math.floor(Math.random() * 256);
      const bTwo = Math.floor(Math.random() * 256);

      breatheBlur += breatheDirection * 1;
      if (breatheBlur >= 11) breatheDirection = -1;
      if (breatheBlur <= 5) breatheDirection = 1;

      const randomFilterColor = `
          drop-shadow(0 0 2.5px rgba(0, 0, 0, 0.25))
          drop-shadow(0 0 ${breatheBlur}px rgba(${rOne}, ${gOne}, ${bOne}, 0.8))
          drop-shadow(0 0 ${breatheBlur}px rgba(${rTwo}, ${gTwo}, ${bTwo}, 0.8))
          drop-shadow(0 0 5px rgba(255, 255, 255, 0.5))
        `;
      const transitionProperty =
        "filter 1.5s cubic-bezier(0.445, 0.05, 0.55, 0.95)";

      const elementArray = [
        obsOverlayFollowDiv,
        lastFollowNameSpan,
        obsOverlaySubDiv,
        lastSubNameSpan,
        obsOverlayDonateDiv,
        lastDonationNameSpan,
      ].filter(Boolean);

      elementArray.forEach((element) => {
        if (!element) return;

        element.style.filter = randomFilterColor;
        element.style.transition = transitionProperty;
      });
    }

    setInterval(() => {
      randomColorFilterToken();
    }, 1000);
  } catch (error) {
    console.error("Haupt-Fehler:", error);
  }
});
