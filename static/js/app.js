"use strict";

const CONTACTS_KEY = "safecircle.contacts.v1";
const fallbackContacts = [];
let contacts = readContacts();
let countdownTimer = null;
let toastTimer = null;

const contactList = document.querySelector("#contact-list");
const contactDialog = document.querySelector("#contact-dialog");
const contactForm = document.querySelector("#contact-form");
const sosDialog = document.querySelector("#sos-dialog");
const privacyDialog = document.querySelector("#privacy-dialog");
const trackingStatus = document.querySelector("#tracking-status");
const trackingLabel = document.querySelector("#tracking-label");
const trackingUpdated = document.querySelector("#tracking-updated");
const startTrackingButton = document.querySelector("#start-tracking");
const stopTrackingButton = document.querySelector("#stop-tracking");
const coordinatesGrid = document.querySelector("#coordinates-grid");
const locationTrail = document.querySelector("#location-trail");
const trailList = document.querySelector("#trail-list");
let locationWatchId = null;
let locationPoints = [];

function readContacts() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONTACTS_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidContact) : [...fallbackContacts];
  } catch (_error) {
    return [...fallbackContacts];
  }
}

function isValidContact(contact) {
  return contact && typeof contact.id === "string" && typeof contact.name === "string";
}

function saveContacts() {
  try {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
    return true;
  } catch (_error) {
    showToast("This browser could not save your changes. Check its storage settings.");
    return false;
  }
}

function renderContacts() {
  contactList.replaceChildren();
  if (contacts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-contacts";
    empty.innerHTML = "<span aria-hidden=\"true\">♡</span><div><strong>Your circle starts with you</strong><p>Add someone you trust, or leave this list empty.</p></div>";
    contactList.append(empty);
    return;
  }

  contacts.forEach((contact) => {
    const row = document.createElement("article");
    row.className = "contact-row";
    const avatar = document.createElement("span");
    avatar.className = "contact-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = contact.name.trim().charAt(0).toUpperCase() || "?";
    const details = document.createElement("div");
    details.className = "contact-details";
    const name = document.createElement("strong");
    name.textContent = contact.name;
    const secondary = document.createElement("p");
    secondary.textContent = [contact.relationship, contact.phone].filter(Boolean).join(" · ") || "No extra details";
    details.append(name, secondary);
    const actions = document.createElement("div");
    actions.className = "contact-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Edit";
    edit.setAttribute("aria-label", `Edit ${contact.name}`);
    edit.addEventListener("click", () => openContactDialog(contact));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete-contact";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${contact.name}`);
    remove.addEventListener("click", () => removeContact(contact.id));
    actions.append(edit, remove);
    row.append(avatar, details, actions);
    contactList.append(row);
  });
}

function openContactDialog(contact = null) {
  contactForm.reset();
  document.querySelector("#contact-form-error").hidden = true;
  document.querySelector("#contact-id").value = contact?.id || "";
  document.querySelector("#contact-dialog-title").textContent = contact ? "Update your person" : "Add someone you trust";
  document.querySelector('.contact-form button[type="submit"]').textContent = contact ? "Save changes" : "Save person";
  if (contact) {
    document.querySelector("#contact-name").value = contact.name || "";
    document.querySelector("#contact-relationship").value = contact.relationship || "";
    document.querySelector("#contact-phone").value = contact.phone || "";
  }
  contactDialog.showModal();
  document.querySelector("#contact-name").focus();
}

function removeContact(id) {
  const contact = contacts.find((item) => item.id === id);
  if (!contact) return;
  if (!window.confirm(`Remove ${contact.name} from this browser?`)) return;
  contacts = contacts.filter((item) => item.id !== id);
  const saved = saveContacts();
  renderContacts();
  showToast(saved ? "Person removed from this browser." : "Person removed for this session; browser storage is unavailable.");
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#contact-name").value.trim();
  const error = document.querySelector("#contact-form-error");
  if (!name) {
    error.textContent = "Please add a name before saving.";
    error.hidden = false;
    document.querySelector("#contact-name").focus();
    return;
  }
  const id = document.querySelector("#contact-id").value;
  const entry = {
    id: id || (window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`),
    name,
    relationship: document.querySelector("#contact-relationship").value.trim(),
    phone: document.querySelector("#contact-phone").value.trim(),
  };
  if (id) contacts = contacts.map((item) => item.id === id ? entry : item);
  else contacts.push(entry);
  const saved = saveContacts();
  renderContacts();
  contactDialog.close();
  showToast(saved
    ? (id ? "Your changes are saved in this browser." : "Person added to your circle.")
    : "Your change is visible for this session; browser storage is unavailable.");
});

document.querySelector("#add-contact").addEventListener("click", () => openContactDialog());
document.querySelector("#cancel-contact").addEventListener("click", () => contactDialog.close());
document.querySelector("#close-contact-dialog").addEventListener("click", () => contactDialog.close());

function openSosDialog() {
  const duration = Number(document.querySelector("#countdown-duration").value);
  let seconds = Number.isFinite(duration) ? duration : 10;
  const number = document.querySelector("#countdown-number");
  const title = document.querySelector("#dialog-title");
  const description = document.querySelector("#dialog-description");
  const label = document.querySelector("#countdown-label");
  const cancelButton = document.querySelector("#cancel-sos");
  title.textContent = "SOS demo is counting down";
  description.textContent = "This is only a local simulation. Nothing is being sent.";
  label.textContent = "seconds until the demo completes";
  number.textContent = String(seconds);
  cancelButton.hidden = false;
  sosDialog.showModal();
  countdownTimer = window.setInterval(() => {
    seconds -= 1;
    number.textContent = String(Math.max(seconds, 0));
    if (seconds <= 0) {
      window.clearInterval(countdownTimer);
      countdownTimer = null;
      title.textContent = "Demo alert completed";
      description.textContent = "The practice countdown finished on this screen.";
      label.textContent = "No one was called or messaged.";
      number.textContent = "✓";
      cancelButton.hidden = true;
      const close = document.querySelector(".dialog-close");
      close.focus();
    }
  }, 1000);
}

function cancelSos() {
  if (countdownTimer !== null) {
    window.clearInterval(countdownTimer);
    countdownTimer = null;
  }
  if (sosDialog.open) sosDialog.close();
  showToast("SOS demo canceled. Nothing was sent.");
}

document.querySelector("#start-sos").addEventListener("click", openSosDialog);
document.querySelector("#hero-start-sos").addEventListener("click", openSosDialog);
document.querySelector("#cancel-sos").addEventListener("click", cancelSos);
document.querySelector(".dialog-close").addEventListener("click", () => {
  if (countdownTimer !== null) cancelSos();
  else sosDialog.close();
});
sosDialog.addEventListener("cancel", (event) => {
  if (countdownTimer !== null) {
    event.preventDefault();
    cancelSos();
  }
});

function renderLocationTrail() {
  trailList.replaceChildren();
  locationPoints.forEach((point) => {
    const item = document.createElement("li");
    item.textContent = `${point.time} · ${point.latitude}, ${point.longitude} (±${point.accuracy} m)`;
    trailList.append(item);
  });
  locationTrail.hidden = locationPoints.length === 0;
}

function stopLocationWatch() {
  if (locationWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(locationWatchId);
  }
  locationWatchId = null;
}

function clearLocationSession() {
  stopLocationWatch();
  locationPoints = [];
  renderLocationTrail();
  coordinatesGrid.hidden = true;
  document.querySelector(".map-off-label").hidden = false;
  trackingStatus.classList.remove("is-active", "is-error");
  trackingLabel.textContent = "Location is off";
  trackingUpdated.textContent = "Nothing is being requested or tracked.";
  startTrackingButton.hidden = false;
  startTrackingButton.disabled = false;
  stopTrackingButton.hidden = true;
  document.querySelector("#current-latitude").textContent = "—";
  document.querySelector("#current-longitude").textContent = "—";
  document.querySelector("#current-accuracy").textContent = "—";
}

function showLocationError(error) {
  clearLocationSession();
  trackingStatus.classList.add("is-error");
  trackingLabel.textContent = "Location is unavailable";
  trackingUpdated.textContent = error.code === error.PERMISSION_DENIED
    ? "Permission was not granted. Nothing has been shared."
    : error.code === error.TIMEOUT
      ? "The request timed out. You can try again when ready."
      : "Your device could not provide a location. Nothing has been shared.";
  startTrackingButton.hidden = false;
  startTrackingButton.disabled = false;
  stopTrackingButton.hidden = true;
}

function updateLocation(position) {
  const now = new Date();
  const point = {
    latitude: position.coords.latitude.toFixed(5),
    longitude: position.coords.longitude.toFixed(5),
    accuracy: Math.round(position.coords.accuracy),
    time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
  };
  locationPoints.unshift(point);
  locationPoints = locationPoints.slice(0, 5);
  document.querySelector("#current-latitude").textContent = point.latitude;
  document.querySelector("#current-longitude").textContent = point.longitude;
  document.querySelector("#current-accuracy").textContent = `±${point.accuracy} m`;
  coordinatesGrid.hidden = false;
  document.querySelector(".map-off-label").hidden = true;
  trackingStatus.classList.remove("is-error");
  trackingStatus.classList.add("is-active");
  trackingLabel.textContent = "Private session is on";
  trackingUpdated.textContent = `Updated at ${point.time}. Stop any time to clear this session.`;
  renderLocationTrail();
}

function startLocationSession() {
  if (locationWatchId !== null) return;
  if (!navigator.geolocation) {
    trackingStatus.classList.add("is-error");
    trackingLabel.textContent = "Location is not supported";
    trackingUpdated.textContent = "This browser cannot provide location updates.";
    return;
  }

  startTrackingButton.disabled = true;
  stopTrackingButton.hidden = false;
  trackingStatus.classList.remove("is-error");
  trackingLabel.textContent = "Waiting for browser permission";
  trackingUpdated.textContent = "Allow the browser prompt to begin this private session.";

  try {
    locationWatchId = navigator.geolocation.watchPosition(
      updateLocation,
      showLocationError,
      { enableHighAccuracy: true, maximumAge: 1000, timeout: 15000 },
    );
  } catch (_error) {
    stopLocationWatch();
    showLocationError({ code: 2 });
  }
}

startTrackingButton.addEventListener("click", startLocationSession);
stopTrackingButton.addEventListener("click", () => {
  clearLocationSession();
  showToast("Location session stopped and cleared from this tab.");
});
window.addEventListener("pagehide", stopLocationWatch);

async function copyNumber(number) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(number);
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = number;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.append(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
    }
    showToast(`Number ${number} copied. Use your phone to place a call if needed.`);
  } catch (_error) {
    showToast(`Number: ${number}. You can enter it in your phone if needed.`);
  }
}

document.querySelectorAll(".number-copy").forEach((button) => {
  button.addEventListener("click", () => copyNumber(button.dataset.number));
});

function openPrivacyDialog() { privacyDialog.showModal(); }
document.querySelector("#privacy-info-button").addEventListener("click", openPrivacyDialog);
document.querySelector("#footer-privacy").addEventListener("click", openPrivacyDialog);
document.querySelector(".privacy-ok").addEventListener("click", () => privacyDialog.close());
privacyDialog.querySelector(".dialog-close").addEventListener("click", () => privacyDialog.close());
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { toast.hidden = true; }, 3000);
}

renderContacts();
