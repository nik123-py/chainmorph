// Main JavaScript file for ChainMorph Dashboard

// DOM Elements
const sidebar = document.getElementById("sidebar")
const mobileMenuToggle = document.getElementById("mobile-menu-toggle")
const connectWalletBtn = document.getElementById("connect-wallet")
const welcomeConnectWalletBtn = document.getElementById("welcome-connect-wallet")
const disconnectWalletBtn = document.getElementById("disconnect-wallet")
const walletAddressEl = document.getElementById("wallet-address")
const walletStatusEl = document.getElementById("wallet-status")
const userAvatarTextEl = document.getElementById("user-avatar-text")
const welcomeScreen = document.getElementById("welcome-screen")
const dashboardContent = document.getElementById("dashboard-content")

// State
let isWalletConnected = false
let walletAddress = ""

// Import Feather Icons (or declare feather if it's already available)
import feather from "feather-icons"

// Toggle sidebar on mobile
if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("sidebar-hidden")

    // Update icon
    const icon = mobileMenuToggle.querySelector("i")
    if (sidebar.classList.contains("sidebar-hidden")) {
      icon.setAttribute("data-feather", "menu")
    } else {
      icon.setAttribute("data-feather", "x")
    }
    feather.replace()
  })
}

// Connect wallet
function connectWallet() {
  // Simulate wallet connection
  isWalletConnected = true
  walletAddress = "0x1234...5678"

  // Update UI
  if (walletAddressEl) walletAddressEl.textContent = walletAddress
  if (walletStatusEl) walletStatusEl.textContent = "Connected"
  if (userAvatarTextEl) userAvatarTextEl.textContent = walletAddress.substring(2, 4).toUpperCase()

  if (connectWalletBtn) connectWalletBtn.style.display = "none"
  if (disconnectWalletBtn) disconnectWalletBtn.style.display = "block"

  // Show dashboard content if on home page
  if (welcomeScreen && dashboardContent) {
    welcomeScreen.style.display = "none"
    dashboardContent.style.display = "block"
  }

  // Save connection state
  localStorage.setItem("isWalletConnected", "true")
}

// Disconnect wallet
function disconnectWallet() {
  // Simulate wallet disconnection
  isWalletConnected = false
  walletAddress = ""

  // Update UI
  if (walletAddressEl) walletAddressEl.textContent = "Not connected"
  if (walletStatusEl) walletStatusEl.textContent = "Disconnected"
  if (userAvatarTextEl) userAvatarTextEl.textContent = "JD"

  if (connectWalletBtn) connectWalletBtn.style.display = "block"
  if (disconnectWalletBtn) disconnectWalletBtn.style.display = "none"

  // Show welcome screen if on home page
  if (welcomeScreen && dashboardContent) {
    welcomeScreen.style.display = "flex"
    dashboardContent.style.display = "none"
  }

  // Save connection state
  localStorage.removeItem("isWalletConnected")
}

// Event listeners
if (connectWalletBtn) {
  connectWalletBtn.addEventListener("click", connectWallet)
}

if (welcomeConnectWalletBtn) {
  welcomeConnectWalletBtn.addEventListener("click", connectWallet)
}

if (disconnectWalletBtn) {
  disconnectWalletBtn.addEventListener("click", disconnectWallet)
}

// Tab functionality
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("tab-trigger") || e.target.closest(".tab-trigger")) {
    const trigger = e.target.classList.contains("tab-trigger") ? e.target : e.target.closest(".tab-trigger")
    const tabId = trigger.getAttribute("data-tab")

    // Update active tab trigger
    document.querySelectorAll(".tab-trigger").forEach((el) => {
      el.classList.remove("active")
    })
    trigger.classList.add("active")

    // Show active tab content
    document.querySelectorAll(".tab-content").forEach((el) => {
      el.classList.remove("active")
    })
    document.getElementById(`tab-${tabId}`).classList.add("active")
  }
})

// Check if wallet was previously connected
document.addEventListener("DOMContentLoaded", () => {
  const wasConnected = localStorage.getItem("isWalletConnected") === "true"
  if (wasConnected) {
    connectWallet()
  }

  // Initialize Feather Icons
  feather.replace()
})

