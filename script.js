(function () {
  "use strict";

  const grid = document.getElementById("grid");
  const filtersEl = document.getElementById("filters");
  const searchInput = document.getElementById("search-input");
  const resultCount = document.getElementById("result-count");
  const noResults = document.getElementById("no-results");
  const surpriseBtn = document.getElementById("surprise-btn");
  const surpriseFact = document.getElementById("surprise-fact");

  let activeGroup = "All";
  let query = "";
  let lastFocused = null;

  // title -> { thumb, page } once fetched from Wikipedia
  const imageCache = Object.create(null);

  function pageUrl(title) {
    return "https://en.wikipedia.org/wiki/" + encodeURIComponent(String(title).replace(/ /g, "_"));
  }

  // Pinned photos (data.js `img`) take priority over whatever the API would pick.
  ANIMALS.forEach((a) => {
    if (a.img) imageCache[a.wiki] = { thumb: a.img, page: pageUrl(a.wiki) };
  });

  // ----- Fetch all photos in batched requests from the Wikipedia API -----
  function fetchImages() {
    const titles = ANIMALS.map((a) => a.wiki).filter(Boolean);
    const batches = [];
    for (let i = 0; i < titles.length; i += 20) batches.push(titles.slice(i, i + 20));

    return Promise.all(
      batches.map((batch) => {
        const url =
          "https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*" +
          "&prop=pageimages&piprop=thumbnail&pithumbsize=720&titles=" +
          encodeURIComponent(batch.join("|"));
        return fetch(url)
          .then((r) => r.json())
          .then((data) => {
            const pages = (data.query && data.query.pages) || {};
            Object.values(pages).forEach((p) => {
              // Don't overwrite a pinned photo from data.js.
              if (p.thumbnail && p.title && !imageCache[p.title]) {
                imageCache[p.title] = { thumb: p.thumbnail.source, page: pageUrl(p.title) };
              }
            });
          })
          .catch(() => {}); // network errors fall back to emoji placeholders
      })
    );
  }

  // ----- Filter chips -----
  const groups = ["All", ...Array.from(new Set(ANIMALS.map((a) => a.group)))];
  groups.forEach((group) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = group;
    chip.setAttribute("aria-pressed", group === "All" ? "true" : "false");
    chip.addEventListener("click", () => {
      activeGroup = group;
      filtersEl.querySelectorAll(".chip").forEach((c) =>
        c.setAttribute("aria-pressed", c === chip ? "true" : "false")
      );
      render();
    });
    filtersEl.appendChild(chip);
  });

  // ----- Card creation -----
  function createCard(animal) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.setAttribute("aria-label", `${animal.name} — see more facts`);

    const media = document.createElement("div");
    media.className = "card__media";
    media.dataset.emoji = animal.emoji;

    const img = imageCache[animal.wiki];
    if (img) {
      const el = document.createElement("img");
      el.className = "card__img";
      el.loading = "lazy";
      el.alt = animal.name;
      // Attach listeners BEFORE setting src so a cached/instant load isn't missed.
      el.addEventListener("load", () => el.classList.add("is-loaded"));
      el.addEventListener("error", () => el.remove()); // fall back to emoji placeholder
      el.src = img.thumb;
      // If the image was already cached, the load event may have fired already.
      if (el.complete && el.naturalWidth > 0) el.classList.add("is-loaded");
      media.appendChild(el);
    }

    const body = document.createElement("div");
    body.className = "card__body";
    body.innerHTML = `
      <span class="card__tag">${animal.group}</span>
      <h2 class="card__name">${animal.name}</h2>
      <p class="card__fact">${animal.fact}</p>`;

    card.appendChild(media);
    card.appendChild(body);
    card.addEventListener("click", () => openModal(animal, card));
    return card;
  }

  // ----- Render -----
  function render() {
    const q = query.trim().toLowerCase();
    const matches = ANIMALS.filter((a) => {
      const inGroup = activeGroup === "All" || a.group === activeGroup;
      if (!inGroup) return false;
      if (!q) return true;
      const haystack = [a.name, a.group, a.fact, a.sci, ...(a.facts || [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    grid.innerHTML = "";
    matches.forEach((a) => grid.appendChild(createCard(a)));

    noResults.hidden = matches.length !== 0;
    resultCount.textContent = matches.length
      ? `Showing ${matches.length} of ${ANIMALS.length} animals`
      : "";
  }

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  // ----- Surprise fact -----
  const ALL_FACTS = ANIMALS.flatMap((a) =>
    (a.facts || []).map((f) => ({ name: a.name, text: f }))
  );
  let lastFactIndex = -1;
  surpriseBtn.addEventListener("click", () => {
    if (!ALL_FACTS.length) return;
    let i = Math.floor(Math.random() * ALL_FACTS.length);
    if (ALL_FACTS.length > 1) {
      while (i === lastFactIndex) i = Math.floor(Math.random() * ALL_FACTS.length);
    }
    lastFactIndex = i;
    const f = ALL_FACTS[i];
    surpriseFact.textContent = `${f.name}: ${f.text}`;
  });

  // ----- Modal -----
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "modal-name");
  modal.innerHTML = `
    <div class="modal__box">
      <button class="modal__close" type="button" aria-label="Close">✕</button>
      <div class="modal__media">
        <img class="modal__img" alt="" />
        <span class="modal__cred"></span>
      </div>
      <div class="modal__content">
        <h2 class="modal__name" id="modal-name"></h2>
        <p class="modal__sci"></p>
        <div class="modal__stats"></div>
        <h3 class="modal__facts-title">Notable facts</h3>
        <ul class="modal__facts"></ul>
        <a class="modal__readmore" target="_blank" rel="noopener">Read more on Wikipedia →</a>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const modalBox = modal.querySelector(".modal__box");
  const closeBtn = modal.querySelector(".modal__close");
  const modalImg = modal.querySelector(".modal__img");
  const modalMedia = modal.querySelector(".modal__media");
  const modalCred = modal.querySelector(".modal__cred");
  const readMore = modal.querySelector(".modal__readmore");

  function openModal(animal, triggerEl) {
    lastFocused = triggerEl || document.activeElement;
    const img = imageCache[animal.wiki];

    if (img) {
      modalImg.src = img.thumb;
      modalImg.alt = animal.name;
      modalImg.style.display = "";
      modalMedia.dataset.emoji = "";
      modalCred.innerHTML = `Photo: <a href="${img.page}" target="_blank" rel="noopener">Wikimedia Commons</a>`;
      readMore.href = img.page;
      readMore.style.display = "";
    } else {
      modalImg.removeAttribute("src");
      modalImg.style.display = "none";
      modalCred.textContent = "";
      readMore.href = "https://en.wikipedia.org/wiki/" + encodeURIComponent((animal.wiki || animal.name).replace(/ /g, "_"));
    }

    modal.querySelector(".modal__name").textContent = animal.name;
    modal.querySelector(".modal__sci").textContent = animal.sci || "";

    const stats = [
      ["Group", animal.group],
      ["Habitat", animal.habitat],
      ["Diet", animal.diet],
      ["Lifespan", animal.lifespan],
      ["Size", animal.size]
    ].filter(([, v]) => v);

    modal.querySelector(".modal__stats").innerHTML = stats
      .map(
        ([label, value]) =>
          `<div class="stat"><div class="stat__label">${label}</div><div class="stat__value">${value}</div></div>`
      )
      .join("");

    modal.querySelector(".modal__facts").innerHTML = (animal.facts || [])
      .map((f) => `<li>${f}</li>`)
      .join("");

    modal.dataset.open = "true";
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.dataset.open = "false";
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.dataset.open === "true") closeModal();
    if (e.key === "Tab" && modal.dataset.open === "true") {
      const focusables = modalBox.querySelectorAll(
        'button, [href], input, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // ----- Init: render immediately (emoji placeholders), then swap in photos -----
  render();
  fetchImages().then(render);
})();
