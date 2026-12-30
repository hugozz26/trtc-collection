const DOC_URL = "https://www.youtube.com/watch?v=YKsDa0wXdzE";

const CARDS = [
  { id: 1, name: "Floppy Fish", rarity: "Common", timestamp: "09:20", seconds: 560, img: "cards/01_Floppy_Fish.jpg", source: "@johncobb.media • Reels", note: "The iconic Season 1 starter critter — timestamp matches the fish flopping in the river." },
  { id: 2, name: "Pondering Penguin", rarity: "Uncommon", timestamp: "03:10", seconds: 190, img: "cards/02_Pondering_Penguin.jpg", source: "@johncobb.media • Reels", note: "Deep in thought overlooking the peaks." },
  { id: 3, name: "Frog on the Log", rarity: "Common", timestamp: "01:58", seconds: 118, img: "cards/03_Frog_on_the_Log.jpg", source: "@johncobb.media • Reels", note: "One of the earliest and most pulled Commons of Season 1." },
  { id: 4, name: "Button Boy", rarity: "Common", timestamp: "00:45", seconds: 45, img: "cards/04_Button_Boy.jpg", source: "@johncobb.media • Reels", note: "Inspired by the brass Filson jacket button close-up at 0:45." },
  { id: 5, name: "Hinting Hedgehog", rarity: "Common", timestamp: "05:00", seconds: 300, img: "cards/05_Hinting_Hedgehog.jpg", source: "@johncobb.media • Reels", note: "Pointed hunters to 05:00 in the documentary to find Rare #26." },
  { id: 6, name: "Oh Deer", rarity: "Common", timestamp: "06:22", seconds: 382, img: "cards/06_Oh_Deer.jpg", source: "@johncobb.media • Reels", note: "Wide-eyed mountain visitor from the early Trial Reel drops." },
  { id: 7, name: "Sketchy Crab", rarity: "Common", timestamp: "03:35", seconds: 215, img: "cards/07_Sketchy_Crab.jpg", source: "@johncobb.media • Reels", note: "Hides the letter “G” on his sketchpad — one of the four clues for #29 King Floppy." },
  { id: 8, name: "Squirrel with a Journal", rarity: "Common", timestamp: "03:17", seconds: 197, img: "cards/08_Squirrel_with_a_Journal.jpg", source: "@johncobb.media • Reels", note: "Taking notes in the pines." },
  { id: 9, name: "Scrolling Snail", rarity: "Uncommon", timestamp: "03:21", seconds: 201, img: "cards/09_Scrolling_Snail.png", source: "@johncobb.media • Reels", note: "A nod to everyone doomscrolling Trial Reels to finish their set." },
  { id: 10, name: "Squirmy Worm", rarity: "Common", timestamp: "05:21", seconds: 321, img: "cards/10_Squirmy_Worm.jpg", source: "@johncobb.media • Reels", note: "Featured in the pinned Day 5 FAQ Reel." },
  { id: 11, name: "Decked Out Duck", rarity: "Common", timestamp: "03:05", seconds: 185, img: "cards/11_Decked_Out_Duck.jpg", source: "@johncobb.media • Reels", note: "Dressed up in grandfather’s Filson jacket from 03:05." },
  { id: 12, name: "Cooler-Than-You Croc", rarity: "Common", timestamp: "05:59", seconds: 359, img: "cards/12_Cooler_Than_You_Croc.jpg", source: "@johncobb.media • Comments", note: "Originally dropped inside Instagram comment sections." },
  { id: 13, name: "Slouchy Skunk", rarity: "Uncommon", timestamp: "00:34", seconds: 34, img: "cards/13_Slouchy_Skunk.jpg", source: "@johncobb.media • Comments", note: "Unlocked via share-challenge comment drops." },
  { id: 14, name: "Frank", rarity: "Common", timestamp: "04:50", seconds: 290, img: "cards/14_Frank.jpg", source: "@johncobb.media • Reels", note: "Grandson of #22 Grampa Frank." },
  { id: 15, name: "Flattened Fly", rarity: "Common", timestamp: "06:20", seconds: 380, img: "cards/15_Flattened_Fly.jpg", source: "@johncobb.media • Reels", note: "Watch out for the flyswatter." },
  { id: 16, name: "Polite Puffer", rarity: "Uncommon", timestamp: "09:29", seconds: 569, img: "cards/16_Polite_Puffer.jpg", source: "@johncobb.media • Reels / Comments", note: "Always wears a bow tie to the occasion." },
  { id: 17, name: "Bear with Me", rarity: "Common", timestamp: "02:29", seconds: 149, img: "cards/17_Bear_with_Me.jpg", source: "@johncobb.media • Reels", note: "Friendly bear waving both paws." },
  { id: 18, name: "Rufus the Roadie", rarity: "Uncommon", timestamp: "08:23", seconds: 503, img: "cards/18_Rufus_the_Roadie.jpg", source: "@johncobb.media • Reels", note: "Hides the letter “K” on his collar for #29 King Floppy." },
  { id: 19, name: "Mighty Mountain Goat", rarity: "Uncommon", timestamp: "06:25", seconds: 385, img: "cards/19_Mighty_Mountain_Goat.jpg", source: "@johncobb.media • DM Drop", note: "Claimed via follow + comment drop." },
  { id: 20, name: "Horticulture Hippo", rarity: "Uncommon", timestamp: "00:49", seconds: 49, img: "cards/20_Horticulture_Hippo.jpg", source: "@johncobb.media • Limited Drop", note: "Originally dropped in a limited 2,500-comment window." },
  { id: 21, name: "Resting Raccoon", rarity: "Uncommon", timestamp: "05:14", seconds: 314, img: "cards/21_Resting_Raccoon.jpg", source: "@rachael_cobb_ • Reels", note: "Hides the letter “I” on the wooden signpost for #29 King Floppy." },
  { id: 22, name: "Grampa Frank", rarity: "Rare", timestamp: "09:10", seconds: 550, img: "cards/22_Grampa_Frank.jpg", source: "@rachael_cobb_ • Vimeo Puzzle", note: "Flashed for 0.2 seconds inside a 2-hour password-gated Vimeo video; hides the letter “N” on his egg." },
  { id: 23, name: "Prince Floppy", rarity: "Rare", timestamp: "09:20", seconds: 560, img: "cards/23_Prince_Floppy.jpg", source: "@rachael_cobb_ • Reels", note: "Floppy Fish grew up — middle evolution before King Floppy." },
  { id: 24, name: "Ole Otter", rarity: "Rare", timestamp: "08:56", seconds: 536, img: "cards/24_Ole_Otter.jpg", source: "@rachael_cobb_ • Post", note: "Hidden on co-creator Rachael Cobb’s Instagram." },
  { id: 25, name: "Silver Fox Silhouette", rarity: "Rare", timestamp: "06:35", seconds: 395, img: "cards/25_Silver_Fox_Silhouette.jpg", source: "@johncobb.media • Reels", note: "The very first Rare card spotted in the wild." },
  { id: 26, name: "Reeling Rabbit", rarity: "Rare", timestamp: "09:27", seconds: 567, img: "cards/26_Reeling_Rabbit.jpg", source: "YouTube • Info Card Puzzle", note: "Unlocked via a 2-second YouTube Info Card at 05:00 in The Place in the Painting." },
  { id: 27, name: "Tasteful Tiger", rarity: "Legendary", timestamp: "09:28", seconds: 568, img: "cards/27_Tasteful_Tiger.jpg", source: "@johncobb.media • Legendary Drop", note: "Third Legendary — gifted to all hunters right before the Mythical kickoff." },
  { id: 28, name: "Whimsy Walrus", rarity: "Legendary", timestamp: "09:36", seconds: 576, img: "cards/28_Whimsy_Walrus.jpg", source: "@touchgrass.media • Multi-Stage Puzzle", note: "Unlocked via the backwards-word puzzle and the legendary YouTuber-apology red herring." },
  { id: 29, name: "King Floppy", rarity: "Legendary", timestamp: "09:20", seconds: 560, img: "cards/29_King_Floppy.jpg", source: "@johncobb.media • 4-Letter Puzzle", note: "Unlocked by combining the hidden letters from #18 (K), #21 (I), #22 (N), and #7 (G)." },
  { id: 30, name: "Mythical — Hidden", rarity: "Mythical", timestamp: "??:??", seconds: null, locked: true, source: "Season 1 Finale 🔒", note: "Intentionally locked to keep the Season 1 Mythical finale 100% spoiler-free. Good luck hunting!" }
];

const grid = document.getElementById("cardGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const tabs = document.querySelectorAll(".tab");

const lightbox = document.getElementById("lightbox");
const lbImage = document.getElementById("lbImage");
const lbMediaWrap = document.getElementById("lbMediaWrap");
const lbNumber = document.getElementById("lbNumber");
const lbRarity = document.getElementById("lbRarity");
const lbTimestamp = document.getElementById("lbTimestamp");
const lbTitle = document.getElementById("lbTitle");
const lbNote = document.getElementById("lbNote");
const lbDocLink = document.getElementById("lbDocLink");

let activeFilter = "all";
let visibleCards = [...CARDS];
let currentLightboxIndex = 0;

function pad(n) {
  return String(n).padStart(2, "0");
}

function renderCards() {
  const q = searchInput.value.trim().toLowerCase();

  visibleCards = CARDS.filter((c) => {
    const matchesFilter = activeFilter === "all" || c.rarity === activeFilter;
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      String(c.id).includes(q) ||
      `#${pad(c.id)}`.includes(q) ||
      c.rarity.toLowerCase().includes(q) ||
      c.timestamp.includes(q);
    return matchesFilter && matchesQuery;
  });

  grid.innerHTML = "";

  if (!visibleCards.length) {
    emptyState.classList.remove("hidden");
    return;
  }
  emptyState.classList.add("hidden");

  visibleCards.forEach((card, idx) => {
    const el = document.createElement("article");
    el.className = card.locked ? "card card-mythical-locked" : "card";
    el.dataset.rarity = card.rarity;
    el.tabIndex = 0;

    if (card.locked) {
      el.innerHTML = `
        <div class="mythical-art">
          <div class="mythical-lock" aria-hidden="true">🔒</div>
          <p>SPOILER PROTECTED</p>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title"><span class="card-num-inline">#30</span> ??? (Mythical)</h3>
            <span class="card-ts">??:??</span>
          </div>
          <div class="card-footer-row">
            <span class="rarity-badge rarity-Mythical">Mythical</span>
            <span class="card-source">No spoilers — go hunt!</span>
          </div>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="card-img-wrap">
          <img src="${card.img}" alt="Card #${pad(card.id)} — ${card.name} (${card.rarity})" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3 class="card-title"><span class="card-num-inline">#${pad(card.id)}</span> ${card.name}</h3>
            <span class="card-ts">${card.timestamp}</span>
          </div>
          <div class="card-footer-row">
            <span class="rarity-badge rarity-${card.rarity}">${card.rarity}</span>
            <span class="card-source">${card.source}</span>
          </div>
        </div>
      `;
    }

    el.addEventListener("click", () => openLightbox(idx));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });

    grid.appendChild(el);
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  const card = visibleCards[index];
  if (!card) return;

  lbNumber.textContent = `#${pad(card.id)}/30`;
  lbRarity.textContent = card.rarity;
  lbRarity.className = `rarity-badge rarity-${card.rarity}`;
  lbTimestamp.textContent = card.timestamp;
  lbTitle.textContent = card.locked ? "??? — Mythical Card (Locked)" : card.name;
  lbNote.textContent = card.note;

  if (card.locked) {
    lbMediaWrap.innerHTML = `
      <div class="mythical-art" style="width:100%; min-height:280px;">
        <div class="mythical-lock" style="width:74px; height:74px; font-size:2rem;">🔒</div>
        <p style="font-size:0.9rem;">CARD #30/30 IS HIDDEN TO AVOID SPOILERS</p>
      </div>
    `;
    lbDocLink.classList.add("hidden");
  } else {
    lbMediaWrap.innerHTML = `<img id="lbImage" src="${card.img}" alt="Card #${pad(card.id)} — ${card.name}" />`;
    if (card.seconds !== null) {
      lbDocLink.href = `${DOC_URL}&t=${card.seconds}s`;
      lbDocLink.classList.remove("hidden");
    } else {
      lbDocLink.classList.add("hidden");
    }
  }

  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}

function stepLightbox(dir) {
  if (!visibleCards.length) return;
  const next = (currentLightboxIndex + dir + visibleCards.length) % visibleCards.length;
  openLightbox(next);
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    activeFilter = tab.dataset.filter;
    renderCards();
  });
});

searchInput.addEventListener("input", renderCards);
document.getElementById("lbClose").addEventListener("click", closeLightbox);
document.getElementById("lbPrev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lbNext").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (e) => {
  if (e.target.dataset.close === "true") closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

renderCards();
