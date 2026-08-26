
    (() => {
      const books = {
        codex: {
          title: "Codex",
          year: "2026",
          description:
            "Codex is an agentic coding workspace built to move from a clear intent to a verified change. It reads the repository, edits across files, runs the tools, and stays with the work until the result is ready to review.",
          steps: [
            {
              title: "Open a real repository",
              body: "Begin in the project you want to change, with its local instructions and existing work intact."
            },
            {
              title: "Describe the outcome",
              body: "State the behavior you want, the constraints that matter, and what a convincing verification looks like."
            },
            {
              title: "Let it inspect first",
              body: "Give Codex room to trace the relevant files, commands, and tests before it edits."
            },
            {
              title: "Review the proof",
              body: "Read the diff and compare the reported checks with the change that was actually made."
            }
          ],
          prompt:
            "Review this repository, identify the smallest safe change that solves [goal], implement it, run the relevant checks, and summarize the evidence.",
          review:
            "Confirm that unrelated files were preserved, the diff matches your intent, and every reported check is relevant to the change."
        },
        claude: {
          title: "Claude Code",
          year: "2026",
          description:
            "Claude Code brings deliberate reasoning into the terminal. It follows context across a codebase, works carefully with files and tools, and turns complex implementation work into a calm, inspectable conversation.",
          steps: [
            {
              title: "Start at the project root",
              body: "Launch the session where the repository instructions, scripts, and source tree can all be discovered."
            },
            {
              title: "Point to the code path",
              body: "Name the feature, file, error, or user journey that should anchor the investigation."
            },
            {
              title: "Plan broad work",
              body: "For a larger change, ask for an inspectable plan before authorizing implementation."
            },
            {
              title: "Keep the loop visible",
              body: "Watch the files, tool output, and assumptions as the conversation moves from diagnosis to verification."
            }
          ],
          prompt:
            "Map the code path behind [feature], explain the current behavior, then implement the smallest safe change and verify it.",
          review:
            "Check the assumptions, tool output, edited files, and whether the final explanation accurately describes the code."
        },
        cursor: {
          title: "Cursor",
          year: "2026",
          description:
            "Cursor places AI inside the editor itself, close to the code and the act of selection. It predicts the next change, reshapes whole files, and keeps the creative loop moving from prompt to production.",
          steps: [
            {
              title: "Open the working file",
              body: "Keep the implementation and its neighboring types, tests, or styles visible in the editor."
            },
            {
              title: "Select useful context",
              body: "Highlight the smallest region that expresses the problem without hiding important dependencies."
            },
            {
              title: "State the invariant",
              body: "Tell Cursor what must not change: behavior, public APIs, performance, accessibility, or visual rhythm."
            },
            {
              title: "Apply in small passes",
              body: "Review each suggestion before accepting it, then run the checks closest to the edited code."
            }
          ],
          prompt:
            "Refactor this component for clarity without changing behavior. Preserve its public API and update the relevant tests.",
          review:
            "Inspect every suggested edit, run the affected tests, and reject any change that weakens the invariant."
        }
      };

      const body = document.body;
      const stage = document.querySelector(".stage");
      const cards = [...document.querySelectorAll(".book-card")];
      const detailPanel = document.querySelector("#detailPanel");
      const detailTitle = document.querySelector("#detailTitle");
      const detailScroll = document.querySelector("#detailScroll");
      const detailDescription = document.querySelector("#detailDescription");
      const detailSteps = document.querySelector("#detailSteps");
      const detailPrompt = document.querySelector("#detailPrompt");
      const detailReview = document.querySelector("#detailReview");
      const detailYear = document.querySelector("#detailYear");
      const closeButton = document.querySelector("#closeButton");
      const menuButton = document.querySelector("#menuButton");
      const menuLayer = document.querySelector("#menuLayer");
      const saveButton = document.querySelector("#saveButton");
      const toast = document.querySelector("#toast");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const coverVideos = [...document.querySelectorAll(".cover-motion")];
      let selectedCard = null;
      let toastTimer = 0;
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      let pointerClientX = -10000;
      let pointerClientY = -10000;

      function showToast(message) {
        window.clearTimeout(toastTimer);
        toast.textContent = message;
        toast.dataset.show = "true";
        toastTimer = window.setTimeout(() => {
          toast.dataset.show = "false";
        }, 1800);
      }

      function syncCoverMotion() {
        coverVideos.forEach((video) => {
          const card = video.closest(".book-card");
          const isVisibleBook =
            body.dataset.mode === "gallery" ||
            (body.dataset.mode === "detail" && card === selectedCard);
          const shouldPlay =
            !reducedMotion.matches &&
            !document.hidden &&
            isVisibleBook;

          if (!shouldPlay) {
            video.pause();
            return;
          }

          const playRequest = video.play();
          if (playRequest) playRequest.catch(() => {});
        });
      }

      function updateParallax() {
        frame = 0;
        if (reducedMotion.matches) return;

        if (body.dataset.mode === "detail" && selectedCard) {
          const bounds = selectedCard.getBoundingClientRect();
          const bookCenterX = bounds.left + bounds.width / 2;
          const bookCenterY = bounds.top + bounds.height / 2;
          const isPointerInViewport =
            pointerClientX >= 0 &&
            pointerClientX <= window.innerWidth &&
            pointerClientY >= 0 &&
            pointerClientY <= window.innerHeight;
          const horizontalReach = pointerClientX < bookCenterX
            ? Math.max(bookCenterX, 1)
            : Math.max(window.innerWidth - bookCenterX, 1);
          const verticalReach = pointerClientY < bookCenterY
            ? Math.max(bookCenterY, 1)
            : Math.max(window.innerHeight - bookCenterY, 1);
          const viewportX = isPointerInViewport
            ? Math.max(-1, Math.min(1, (pointerClientX - bookCenterX) / horizontalReach))
            : -5 / 16;
          const viewportY = isPointerInViewport
            ? Math.max(-1, Math.min(1, (pointerClientY - bookCenterY) / verticalReach))
            : 0;
          selectedCard.style.setProperty("--detail-yaw", `${viewportX * 16}deg`);
          selectedCard.style.setProperty("--detail-pitch", `${viewportY * -10}deg`);
          selectedCard.dataset.orbiting = String(isPointerInViewport);
          return;
        }

        if (body.dataset.mode !== "gallery") return;

        document.documentElement.style.setProperty("--mx", `${pointerX * 11}px`);
        document.documentElement.style.setProperty("--my", `${pointerY * 8}px`);

        cards.forEach((card, index) => {
          const depth = index === 1 ? 1 : .58;
          card.style.setProperty("--local-x", `${pointerX * 15 * depth}px`);
          card.style.setProperty("--local-y", `${pointerY * 9 * depth}px`);
        });
      }

      function selectBook(card) {
        if (body.dataset.mode === "detail") return;
        const data = books[card.dataset.book];
        if (!data) return;

        selectedCard = card;
        selectedCard.style.setProperty("--detail-yaw", "-5deg");
        selectedCard.style.setProperty("--detail-pitch", "0deg");
        selectedCard.dataset.orbiting = "false";
        detailTitle.textContent = data.title;
        detailDescription.textContent = data.description;
        detailSteps.replaceChildren(...data.steps.map((step) => {
          const item = document.createElement("li");
          const copy = document.createElement("span");
          const title = document.createElement("strong");
          const bodyCopy = document.createElement("span");
          copy.className = "doc-step-copy";
          title.textContent = step.title;
          bodyCopy.textContent = step.body;
          copy.append(title, bodyCopy);
          item.append(copy);
          return item;
        }));
        detailPrompt.textContent = data.prompt;
        detailReview.textContent = data.review;
        detailScroll.scrollTop = 0;
        detailYear.textContent = data.year;
        cards.forEach((item) => item.classList.toggle("selected", item === card));
        cards.forEach((item) => { item.tabIndex = -1; });
        body.dataset.mode = "detail";
        syncCoverMotion();
        detailPanel.setAttribute("aria-hidden", "false");
        detailPanel.inert = false;
        closeButton.tabIndex = 0;
        saveButton.setAttribute("aria-pressed", "false");
        window.setTimeout(() => {
          closeButton.focus({ preventScroll: true });
          if (window.innerWidth > 900) stage.scrollTop = 0;
        }, reducedMotion.matches ? 0 : 700);
      }

      function closeDetail() {
        if (body.dataset.mode !== "detail") return;
        body.dataset.mode = "gallery";
        syncCoverMotion();
        detailPanel.setAttribute("aria-hidden", "true");
        detailPanel.inert = true;
        closeButton.tabIndex = -1;
        const lastCard = selectedCard;
        lastCard?.style.setProperty("--detail-yaw", "-5deg");
        lastCard?.style.setProperty("--detail-pitch", "0deg");
        if (lastCard) lastCard.dataset.orbiting = "false";
        window.setTimeout(() => {
          cards.forEach((card) => card.classList.remove("selected"));
          cards.forEach((card) => { card.tabIndex = 0; });
          selectedCard = null;
          lastCard?.focus({ preventScroll: true });
          if (window.innerWidth > 900) stage.scrollTop = 0;
        }, reducedMotion.matches ? 0 : 700);
      }

      function toggleMenu(force) {
        const willOpen = typeof force === "boolean"
          ? force
          : body.dataset.menu !== "open";
        body.dataset.menu = willOpen ? "open" : "closed";
        menuLayer.inert = !willOpen;
        menuButton.setAttribute("aria-expanded", String(willOpen));
        menuButton.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
      }

      cards.forEach((card) => {
        card.addEventListener("click", () => selectBook(card));
        card.addEventListener("pointerenter", () => card.dataset.hovered = "true");
        card.addEventListener("pointerleave", () => card.dataset.hovered = "false");
      });

      coverVideos.forEach((video) => {
        const revealVideo = () => { video.dataset.ready = "true"; };
        if (video.readyState >= 2) {
          revealVideo();
        } else {
          video.addEventListener("loadeddata", revealVideo, { once: true });
        }
      });

      document.addEventListener("visibilitychange", syncCoverMotion);
      if (reducedMotion.addEventListener) {
        reducedMotion.addEventListener("change", syncCoverMotion);
      } else {
        reducedMotion.addListener(syncCoverMotion);
      }
      syncCoverMotion();

      window.addEventListener("pointermove", (event) => {
        pointerX = event.clientX / window.innerWidth - .5;
        pointerY = event.clientY / window.innerHeight - .5;
        pointerClientX = event.clientX;
        pointerClientY = event.clientY;
        if (!frame) frame = window.requestAnimationFrame(updateParallax);
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
        pointerClientX = -10000;
        pointerClientY = -10000;
        if (!frame) frame = window.requestAnimationFrame(updateParallax);
      });

      closeButton.addEventListener("click", closeDetail);
      menuButton.addEventListener("click", () => toggleMenu());

      saveButton.addEventListener("click", () => {
        const saved = saveButton.getAttribute("aria-pressed") !== "true";
        saveButton.setAttribute("aria-pressed", String(saved));
        showToast(saved ? "Saved to your reading list." : "Removed from your reading list.");
      });

      document.addEventListener("click", (event) => {
        const toastTarget = event.target.closest("[data-toast]");
        if (toastTarget) {
          event.preventDefault();
          showToast(toastTarget.dataset.toast);
        }

        if (event.target.closest("[data-menu-close]")) {
          toggleMenu(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          if (body.dataset.menu === "open") {
            toggleMenu(false);
          } else {
            closeDetail();
          }
        }
      });
    })();
  