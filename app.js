
const SCREENS = {
  welcome: { img: "assets/welcome-back-screen.jpg", title: "My Wardrobe" },
  signup: { img: "assets/frame-5.jpg", title: "Create account" },
  login: { img: "assets/frame-4.jpg", title: "Log in" },
  splash: { img: "assets/splash.jpg", title: "Splash" },
  home: { img: "assets/home-page.jpg", title: "Home" },
  closet: { img: "assets/my-closet.jpg", title: "My Collection" },
  selectItems: { img: "assets/select-items.jpg", title: "Select items" },
  addItem: { img: "assets/add-new-item.jpg", title: "Add new item" },
  itemDetails: { img: "assets/item-details.jpg", title: "Item details" },
  studio: { img: "assets/outfit-studio.jpg", title: "Your studio" },
  generator: { img: "assets/before-click-create-your-look-frame.jpg", title: "Outfit generator" },
  generatorEveryday: { img: "assets/after-click-everyday.jpg", title: "Everyday outfit" },
  generatorParty: { img: "assets/after-click-partyl.jpg", title: "Party outfit" },
  generatorUniversity: { img: "assets/after-click-university.jpg", title: "University outfit" },
  generatorFormal: { img: "assets/after-click-formal.jpg", title: "Formal outfit" },
  generated: { img: "assets/generated-outfit.jpg", title: "Your new look" },
  outfitDetails: { img: "assets/outfit-details.jpg", title: "Outfit details" },
  designer: { img: "assets/outfit-designer.jpg", title: "Outfit designer" },
  designerUpload: { img: "assets/outfit-designer-upoad.jpg", title: "Upload garment" },
  canvas: { img: "assets/frame-29.jpg", title: "Your outfit canvas" },
  planner: { img: "assets/outfit-planner.jpg", title: "Outfit planner" },
  planOutfit: { img: "assets/plan-outfit.jpg", title: "Plan outfit" },
  beforeBuy: { img: "assets/before-you-buy.jpg", title: "Before you buy" },
  compatibility: { img: "assets/compatibility.jpg", title: "Compatibility" },
  compare: { img: "assets/compare-purchases.jpg", title: "Compare purchases" },
  insights: { img: "assets/wardrobe-insights.jpg", title: "Wardrobe insights" },
  preferences: { img: "assets/your-style.jpg", title: "Your style" },
  profile: { img: "assets/profile-settings.jpg", title: "Profile & settings" },
  saved: { img: "assets/saved-outfits.jpg", title: "Saved outfits" }
};

const $ = selector => document.querySelector(selector);
const toast = $("#toast");
const modal = $("#modal");

let current = "splash";
let historyStack = [];
let toastTimer;

const navRoutes = [
  "home",
  "studio",
  "welcome",
  "preferences",
  "beforeBuy",
  "insights",
  "profile"
];

const navLabels = [
  "Home",
  "Outfit Studio",
  "My Wardrobe",
  "Your Style",
  "Before You Buy",
  "Wardrobe Insights",
  "Settings"
];

// Home and the six main application screens are at the same level.
const mainScreens = [
  "home",
  "welcome",
  "studio",
  "profile",
  "insights",
  "preferences",
  "beforeBuy"
];

const hotspots = {
  splash: [
    { x: 5, y: 75, w: 90, h: 18, to: "login", label: "Get started" }
  ],

  // My Wardrobe is a main application screen, not an authentication screen.
  // Its navigation is provided by the bottom navigation.
  welcome: [],

  login: [
    { x: 8, y: 66, w: 84, h: 8, to: "home", label: "Log in" },
    { x: 25, y: 84, w: 50, h: 8, to: "signup", label: "Create an account" }
  ],

  signup: [
    { x: 8, y: 78, w: 84, h: 8, action: "signup", label: "Create account" }
  ],

  home: [
    { x: 5, y: 21, w: 90, h: 19, to: "studio", label: "Open outfit studio" },
    { x: 4, y: 41, w: 45, h: 13, to: "welcome", label: "My Wardrobe" },
    { x: 51, y: 41, w: 45, h: 13, to: "studio", label: "Outfit studio" },
    { x: 4, y: 55, w: 45, h: 12, to: "insights", label: "Wardrobe insights" },
    { x: 51, y: 55, w: 45, h: 12, to: "preferences", label: "Your style" },
    { x: 4, y: 69, w: 45, h: 12, to: "beforeBuy", label: "Before you buy" },
    { x: 51, y: 69, w: 45, h: 12, to: "profile", label: "Settings" }
  ],

  closet: [
    { x: 5, y: 0, w: 18, h: 9, action: "back", label: "Back" },
    { x: 7, y: 44, w: 40, h: 24, to: "itemDetails", label: "Open clothing item" },
    { x: 52, y: 44, w: 40, h: 24, to: "itemDetails", label: "Open clothing item" },
    { x: 7, y: 72, w: 40, h: 20, to: "itemDetails", label: "Open clothing item" },
    { x: 52, y: 72, w: 40, h: 20, to: "itemDetails", label: "Open clothing item" },
    { x: 25, y: 89, w: 50, h: 5, to: "addItem", label: "Add item" }
  ],

  selectItems: [
    { x: 5, y: 0, w: 20, h: 10, action: "back", label: "Back" },
    { x: 6, y: 40, w: 42, h: 24, action: "toggle", label: "Select first item" },
    { x: 52, y: 40, w: 42, h: 24, action: "toggle", label: "Select second item" },
    { x: 6, y: 69, w: 42, h: 24, action: "toggle", label: "Select third item" },
    { x: 52, y: 69, w: 42, h: 24, action: "toggle", label: "Select fourth item" },
    { x: 10, y: 90, w: 80, h: 5, to: "designer", label: "Add selected items" }
  ],

  addItem: [
    { x: 5, y: 0, w: 20, h: 10, action: "back", label: "Back" },
    { x: 12, y: 15, w: 76, h: 26, action: "upload", label: "Upload clothing image" },
    { x: 5, y: 86, w: 90, h: 9, action: "saveItem", label: "Save details" }
  ],

  itemDetails: [
    { x: 4, y: 0, w: 18, h: 9, action: "back", label: "Back" },
    { x: 5, y: 88, w: 45, h: 5, action: "saveOutfit", label: "Save item" },
    { x: 52, y: 88, w: 20, h: 5, to: "addItem", label: "Edit item" },
    { x: 74, y: 88, w: 22, h: 5, action: "deleteItem", label: "Delete item" }
  ],

  studio: [
    { x: 5, y: 25, w: 45, h: 33, to: "designer", label: "Outfit designer" },
    { x: 51, y: 25, w: 44, h: 33, to: "generator", label: "Outfit generator" },
    { x: 5, y: 66, w: 90, h: 14, to: "saved", label: "Saved outfits" },
    { x: 5, y: 84, w: 90, h: 9, to: "planner", label: "Outfit planner" }
  ],

  generator: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 6, y: 15, w: 88, h: 15, action: "chooseOccasion", label: "Choose occasion" },
    { x: 5, y: 30, w: 90, h: 46, action: "chooseItems", label: "Select clothing items" },
    { x: 5, y: 88, w: 90, h: 9, to: "generatorEveryday", label: "Generate outfit" }
  ],

  generatorEveryday: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 4, y: 88, w: 92, h: 9, to: "generated", label: "Generate outfit" }
  ],

  generatorParty: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 4, y: 88, w: 92, h: 9, to: "generated", label: "Generate outfit" }
  ],

  generatorUniversity: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 4, y: 88, w: 92, h: 9, to: "generated", label: "Generate outfit" }
  ],

  generatorFormal: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 4, y: 88, w: 92, h: 9, to: "generated", label: "Generate outfit" }
  ],

  generated: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 5, y: 88, w: 44, h: 5, action: "saveOutfit", label: "Save outfit" },
    { x: 52, y: 88, w: 42, h: 5, to: "outfitDetails", label: "View outfit" }
  ],

  outfitDetails: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 12, y: 87, w: 76, h: 8, action: "saveOutfit", label: "Save outfit" }
  ],

  designer: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 4, y: 16, w: 45, h: 8, to: "closet", label: "My Collection" },
    { x: 52, y: 16, w: 43, h: 8, to: "designerUpload", label: "Upload" },
    { x: 5, y: 32, w: 90, h: 48, action: "selectCanvasItem", label: "Choose garments" },
    { x: 5, y: 86, w: 45, h: 7, action: "saveOutfit", label: "Save outfit" },
    { x: 52, y: 86, w: 43, h: 7, action: "clearCanvas", label: "Clear canvas" }
  ],

  designerUpload: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 10, y: 25, w: 80, h: 18, action: "upload", label: "Upload garment image" },
    { x: 5, y: 86, w: 45, h: 7, action: "saveUpload", label: "Save outfit" },
    { x: 52, y: 86, w: 43, h: 7, action: "back", label: "Cancel" }
  ],

  planner: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 5, y: 20, w: 90, h: 17, to: "planOutfit", label: "Plan outfit" },
    { x: 5, y: 42, w: 90, h: 17, to: "outfitDetails", label: "Open saved plan" },
    { x: 5, y: 65, w: 90, h: 17, to: "outfitDetails", label: "Open saved plan" }
  ],

  planOutfit: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 6, y: 24, w: 88, h: 14, action: "pickDate", label: "Choose date" },
    { x: 6, y: 40, w: 88, h: 27, action: "chooseOccasion", label: "Choose occasion" },
    { x: 6, y: 70, w: 88, h: 12, to: "selectItems", label: "Add notes or items" },
    { x: 5, y: 88, w: 90, h: 9, action: "savePlan", label: "Save plan" }
  ],

  beforeBuy: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 8, y: 24, w: 84, h: 22, action: "upload", label: "Upload item to compare" },
    { x: 5, y: 87, w: 90, h: 6, to: "compatibility", label: "Check compatibility" }
  ],

  compatibility: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 5, y: 87, w: 90, h: 8, to: "compare", label: "Compare purchases" }
  ],

  compare: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 5, y: 87, w: 90, h: 8, to: "beforeBuy", label: "Keep comparing" }
  ],

  insights: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" }
  ],

  preferences: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 6, y: 88, w: 88, h: 5, action: "savePreferences", label: "Save preferences" }
  ],

  profile: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 62, y: 10, w: 33, h: 9, action: "editProfile", label: "Edit profile" },
    { x: 6, y: 89, w: 88, h: 5, action: "logout", label: "Log out" }
  ],

  saved: [
    { x: 4, y: 0, w: 18, h: 10, action: "back", label: "Back" },
    { x: 5, y: 20, w: 90, h: 19, to: "outfitDetails", label: "Open saved outfit" },
    { x: 5, y: 42, w: 90, h: 19, to: "outfitDetails", label: "Open saved outfit" },
    { x: 5, y: 64, w: 90, h: 19, to: "outfitDetails", label: "Open saved outfit" }
  ]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2100);
}

// Normal navigation keeps a back history.
function go(route, push = true) {
  if (!SCREENS[route]) return;

  if (push && current !== route) {
    historyStack.push(current);
  }

  current = route;
  render();
}

// Bottom navigation switches between the main screens.
function openTab(route) {
  if (!SCREENS[route]) return;

  historyStack = [];
  current = route;
  render();
}

function back() {
  if (historyStack.length > 0) {
    current = historyStack.pop();
  } else {
    current = "home";
  }

  render();
}

function render() {
  const screen = SCREENS[current];

  $("#screenImage").src = screen.img;
  $("#screenImage").alt = screen.title;

  const hotspotsContainer = $("#hotspots");
  hotspotsContainer.innerHTML = "";

  // Draw clickable areas for the current screen.
  (hotspots[current] || []).forEach(h => {
    const button = document.createElement("button");
    button.className = "hotspot";

    button.style.left = h.x + "%";
    button.style.top = h.y + "%";
    button.style.width = h.w + "%";
    button.style.height = h.h + "%";

    button.setAttribute("aria-label", h.label || "Open");
    button.title = h.label || "";

    button.addEventListener("click", () => activate(h));
    hotspotsContainer.appendChild(button);
  });

  // Show bottom navigation on Home and all six main screens.
  if (mainScreens.includes(current)) {
    const nav = document.createElement("div");
    nav.className = "nav-hotspots";

    navRoutes.forEach((route, index) => {
      const button = document.createElement("button");
      button.className = "nav-hit";

      button.style.left = (index * (100 / 7)) + "%";
      button.style.width = (100 / 7) + "%";

      button.setAttribute("aria-label", navLabels[index]);
      button.title = navLabels[index];

      button.addEventListener("click", () => openTab(route));
      nav.appendChild(button);
    });

    hotspotsContainer.appendChild(nav);
  }

  // Back button is hidden on authentication screens and Home.
  $("#backButton").hidden = ["splash", "login", "signup", "home"].includes(current);
  $("#backButton").onclick = back;
}

function activate(h) {
  if (h.to) {
    if (h.to === "home") {
      historyStack = [];
      go("home", false);
    } else {
      go(h.to);
    }

    return;
  }

  switch (h.action) {
    case "back":
      back();
      break;

    case "signup":
      historyStack = [];
      go("home", false);
      showToast("Welcome to ClosetCraft!");
      break;

    case "upload":
      $("#fileInput").click();
      break;

    case "saveItem":
      showToast("Item saved");
      go("closet");
      break;

    case "saveOutfit":
      showToast("Outfit saved");
      go("saved");
      break;

    case "deleteItem":
      confirmAction("Delete this clothing item?", () => {
        showToast("Item deleted");
        go("closet");
      });
      break;

    case "toggle":
      h.used = !h.used;
      showToast(h.used ? "Item selected" : "Item unselected");
      break;

    case "chooseItems":
      go("selectItems");
      break;

    case "chooseOccasion":
      openChoice(
        "Choose an occasion",
        ["Everyday", "Party", "University", "Formal"],
        value => {
          const routes = {
            Everyday: "generatorEveryday",
            Party: "generatorParty",
            University: "generatorUniversity",
            Formal: "generatorFormal"
          };

          go(routes[value] || "generator");
        }
      );
      break;

    case "pickDate":
      openChoice(
        "Choose a date",
        ["Today", "Tomorrow", "This weekend", "Choose another date"],
        () => showToast("Date selected")
      );
      break;

    case "savePlan":
      showToast("Plan saved");
      go("planner");
      break;

    case "savePreferences":
      showToast("Preferences saved");
      go("profile");
      break;

    case "saveUpload":
      showToast("Garment saved");
      go("designer");
      break;

    case "selectCanvasItem":
      go("closet");
      break;

    case "clearCanvas":
      confirmAction("Clear your outfit canvas?", () => {
        showToast("Canvas cleared");
      });
      break;

    case "editProfile":
      showToast("Profile editing is available in this demo");
      break;

    case "logout":
      confirmAction("Log out of ClosetCraft?", () => {
        historyStack = [];
        go("login", false);
      });
      break;

    default:
      showToast("This action is ready for local demo interaction");
  }
}

function confirmAction(message, onConfirm) {
  modal.innerHTML = `
    <div class="dialog">
      <p>${message}</p>
      <div class="dialog-actions">
        <button id="cancel">Cancel</button>
        <button id="yes">Confirm</button>
      </div>
    </div>
  `;

  modal.classList.add("open");

  $("#cancel").onclick = () => modal.classList.remove("open");

  $("#yes").onclick = () => {
    modal.classList.remove("open");
    onConfirm();
  };
}

function openChoice(title, options, callback) {
  modal.innerHTML = `
    <div class="dialog">
      <h3>${title}</h3>
      <div class="choices">
        ${options.map(option => `<button>${option}</button>`).join("")}
      </div>
      <button class="cancel-choice">Cancel</button>
    </div>
  `;

  modal.classList.add("open");

  modal.querySelectorAll(".choices button").forEach(button => {
    button.onclick = () => {
      modal.classList.remove("open");
      callback(button.textContent);
    };
  });

  modal.querySelector(".cancel-choice").onclick = () => {
    modal.classList.remove("open");
  };
}

// Image upload
$("#fileInput").addEventListener("change", event => {
  const file = event.target.files[0];

  if (file) {
    showToast("Selected " + file.name);
  }
});

// Help button, if present
const helpButton = $("#helpButton");

if (helpButton) {
  helpButton.onclick = () => {
    showToast("Tap the screen areas to navigate ClosetCraft");
  };
}

// Escape key acts as Back.
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (modal.classList.contains("open")) {
      modal.classList.remove("open");
    } else {
      back();
    }
  }
});

// Start application.
render();
