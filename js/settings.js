// Settings page JavaScript

// DOM Elements
const saveAccountBtn = document.getElementById("save-account")
const saveSecurityBtn = document.getElementById("save-security")
const saveNotificationsBtn = document.getElementById("save-notifications")
const savePreferencesBtn = document.getElementById("save-preferences")
const themeLightBtn = document.getElementById("theme-light")
const themeDarkBtn = document.getElementById("theme-dark")
const themeSystemBtn = document.getElementById("theme-system")

// Save settings with loading state
function saveSettings(button) {
  const originalText = button.innerHTML

  // Show loading state
  button.innerHTML = "Saving..."
  button.disabled = true

  // Simulate API call
  setTimeout(() => {
    // Restore button
    button.innerHTML = originalText
    button.disabled = false

    // Show success message (could be implemented with a toast notification)
    console.log("Settings saved successfully")
  }, 1000)
}

// Theme switching
function setTheme(theme) {
  // Update buttons
  themeLightBtn.classList.remove("btn-primary")
  themeDarkBtn.classList.remove("btn-primary")
  themeSystemBtn.classList.remove("btn-primary")

  themeLightBtn.classList.add("btn-outline")
  themeDarkBtn.classList.add("btn-outline")
  themeSystemBtn.classList.add("btn-outline")

  if (theme === "light") {
    themeLightBtn.classList.remove("btn-outline")
    themeLightBtn.classList.add("btn-primary")
    document.documentElement.classList.remove("dark")
  } else if (theme === "dark") {
    themeDarkBtn.classList.remove("btn-outline")
    themeDarkBtn.classList.add("btn-primary")
    document.documentElement.classList.add("dark")
  } else {
    themeSystemBtn.classList.remove("btn-outline")
    themeSystemBtn.classList.add("btn-primary")

    // Check system preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    if (prefersDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  // Save preference
  localStorage.setItem("theme", theme)
}

// Event listeners
if (saveAccountBtn) {
  saveAccountBtn.addEventListener("click", () => saveSettings(saveAccountBtn))
}

if (saveSecurityBtn) {
  saveSecurityBtn.addEventListener("click", () => saveSettings(saveSecurityBtn))
}

if (saveNotificationsBtn) {
  saveNotificationsBtn.addEventListener("click", () => saveSettings(saveNotificationsBtn))
}

if (savePreferencesBtn) {
  savePreferencesBtn.addEventListener("click", () => saveSettings(savePreferencesBtn))
}

if (themeLightBtn) {
  themeLightBtn.addEventListener("click", () => setTheme("light"))
}

if (themeDarkBtn) {
  themeDarkBtn.addEventListener("click", () => setTheme("dark"))
}

if (themeSystemBtn) {
  themeSystemBtn.addEventListener("click", () => setTheme("system"))
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Load saved theme
  const savedTheme = localStorage.getItem("theme") || "dark"
  setTheme(savedTheme)
})

