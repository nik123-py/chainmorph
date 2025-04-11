// AI Optimizations page JavaScript

// Import feather icons
import feather from "feather-icons"

// Mock data for AI optimizations
const mockOptimizations = [
  {
    id: "1",
    title: "Optimize Gas Usage in Transfer Function",
    contract: "TokenSwap",
    address: "0x1234567890abcdef1234567890abcdef12345678",
    type: "gas",
    status: "pending",
    createdAt: "2023-07-15T10:30:00Z",
    estimatedSavings: "30% gas reduction",
    description:
      "The current implementation of the transfer function uses excessive gas. This optimization reduces gas consumption by 30% by eliminating redundant storage operations.",
    codeChanges: {
      before: `function transfer(address to, uint256 amount) public {
  require(balances[msg.sender] >= amount, "Insufficient balance");
  balances[msg.sender] = balances[msg.sender] - amount;
  balances[to] = balances[to] + amount;
  emit Transfer(msg.sender, to, amount);
}`,
      after: `function transfer(address to, uint256 amount) public {
  uint256 senderBalance = balances[msg.sender];
  require(senderBalance >= amount, "Insufficient balance");
  unchecked {
    balances[msg.sender] = senderBalance - amount;
    balances[to] += amount;
  }
  emit Transfer(msg.sender, to, amount);
}`,
    },
  },
  {
    id: "2",
    title: "Implement ERC721A for Batch Minting",
    contract: "NFT Marketplace",
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    type: "feature",
    status: "approved",
    createdAt: "2023-07-10T14:20:00Z",
    approvedAt: "2023-07-11T09:15:00Z",
    estimatedSavings: "60% gas reduction for batch mints",
    description:
      "Replace the standard ERC721 implementation with ERC721A to significantly reduce gas costs when minting multiple NFTs in a single transaction.",
    codeChanges: {
      before: `// Standard ERC721 mint function
function mint(address to, uint256 tokenId) public {
  require(!_exists(tokenId), "Token already minted");
  _mint(to, tokenId);
}`,
      after: `// ERC721A batch mint function
function mint(address to, uint256 quantity) public {
  _mint(to, quantity);
}`,
    },
  },
  {
    id: "3",
    title: "Fix Reentrancy Vulnerability",
    contract: "Governance",
    address: "0xdef1234567890abcdef1234567890abcdef123456",
    type: "security",
    status: "pending",
    createdAt: "2023-07-16T11:45:00Z",
    estimatedSavings: "Prevents potential fund loss",
    description:
      "A critical reentrancy vulnerability was detected in the withdraw function. This fix implements the checks-effects-interactions pattern to prevent reentrancy attacks.",
    codeChanges: {
      before: `function withdraw(uint256 amount) public {
  require(balances[msg.sender] >= amount, "Insufficient balance");
  (bool success, ) = msg.sender.call{value: amount}("");
  require(success, "Transfer failed");
  balances[msg.sender] -= amount;
}`,
      after: `function withdraw(uint256 amount) public {
  require(balances[msg.sender] >= amount, "Insufficient balance");
  balances[msg.sender] -= amount;
  (bool success, ) = msg.sender.call{value: amount}("");
  require(success, "Transfer failed");
}`,
    },
  },
  {
    id: "4",
    title: "Optimize Storage Layout",
    contract: "Staking Pool",
    address: "0x7890abcdef1234567890abcdef1234567890abcd",
    type: "gas",
    status: "rejected",
    createdAt: "2023-07-12T16:30:00Z",
    rejectedAt: "2023-07-13T10:20:00Z",
    estimatedSavings: "15% gas reduction",
    description:
      "Optimize contract storage layout by packing related variables to use fewer storage slots, reducing gas costs for state-changing operations.",
    codeChanges: {
      before: `// Unpacked storage
uint256 public totalStaked;
uint256 public rewardRate;
uint256 public lastUpdateTime;
uint256 public rewardPerTokenStored;`,
      after: `// Packed storage
struct StakingData {
  uint128 totalStaked;
  uint32 rewardRate;
  uint32 lastUpdateTime;
  uint64 rewardPerTokenStored;
}
StakingData public stakingData;`,
    },
  },
  {
    id: "5",
    title: "Implement Access Control with Roles",
    contract: "Lending Protocol",
    address: "0x567890abcdef1234567890abcdef1234567890ab",
    type: "security",
    status: "approved",
    createdAt: "2023-07-08T09:10:00Z",
    approvedAt: "2023-07-09T14:30:00Z",
    estimatedSavings: "Enhanced security",
    description:
      "Replace the simple owner pattern with a role-based access control system to provide more granular permissions and improve security.",
    codeChanges: {
      before: `// Simple owner pattern
address public owner;

modifier onlyOwner() {
  require(msg.sender == owner, "Not owner");
  _;
}

function setInterestRate(uint256 newRate) public onlyOwner {
  interestRate = newRate;
}`,
      after: `// Role-based access control
bytes32 public constant RATE_SETTER_ROLE = keccak256("RATE_SETTER_ROLE");
bytes32 public constant ADMIN_ROLE = keccak256("ADMIN_ROLE");

function setInterestRate(uint256 newRate) public {
  require(hasRole(RATE_SETTER_ROLE, msg.sender), "Must have rate setter role");
  interestRate = newRate;
}`,
    },
  },
]

// DOM Elements
const allOptimizationsEl = document.getElementById("all-optimizations")
const pendingOptimizationsEl = document.getElementById("pending-optimizations")
const approvedOptimizationsEl = document.getElementById("approved-optimizations")
const rejectedOptimizationsEl = document.getElementById("rejected-optimizations")
const optimizationSearch = document.getElementById("optimization-search")
const typeFilter = document.getElementById("type-filter")
const statusFilter = document.getElementById("status-filter")

// Filter optimizations
function filterOptimizations() {
  const searchTerm = optimizationSearch.value.toLowerCase()
  const typeValue = typeFilter.value
  const statusValue = statusFilter.value

  const filteredOptimizations = mockOptimizations.filter((opt) => {
    const matchesSearch =
      opt.title.toLowerCase().includes(searchTerm) ||
      opt.contract.toLowerCase().includes(searchTerm) ||
      opt.address.toLowerCase().includes(searchTerm)

    const matchesType = typeValue === "all" || opt.type === typeValue

    const matchesStatus = statusValue === "all" || opt.status === statusValue

    return matchesSearch && matchesType && matchesStatus
  })

  renderOptimizations(filteredOptimizations)
}

// Render optimizations
function renderOptimizations(optimizations) {
  // Group optimizations by status
  const pendingOptimizations = optimizations.filter((opt) => opt.status === "pending")
  const approvedOptimizations = optimizations.filter((opt) => opt.status === "approved")
  const rejectedOptimizations = optimizations.filter((opt) => opt.status === "rejected")

  // Render all optimizations
  renderOptimizationGroup(allOptimizationsEl, optimizations)

  // Render pending optimizations
  renderOptimizationGroup(pendingOptimizationsEl, pendingOptimizations)

  // Render approved optimizations
  renderOptimizationGroup(approvedOptimizationsEl, approvedOptimizations)

  // Render rejected optimizations
  renderOptimizationGroup(rejectedOptimizationsEl, rejectedOptimizations)

  // Update tab counts
  document.querySelectorAll(".tab-trigger").forEach((el) => {
    const tabId = el.getAttribute("data-tab")
    let count = 0

    if (tabId === "all") count = optimizations.length
    else if (tabId === "pending") count = pendingOptimizations.length
    else if (tabId === "approved") count = approvedOptimizations.length
    else if (tabId === "rejected") count = rejectedOptimizations.length

    el.textContent = `${tabId.charAt(0).toUpperCase() + tabId.slice(1)} (${count})`
  })
}

// Render optimization group
function renderOptimizationGroup(container, optimizations) {
  if (!container) return

  if (optimizations.length === 0) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-center">
        <div class="rounded-full bg-muted p-3 mb-4">
          <i data-feather="${container.id === "pending-optimizations" ? "clock" : container.id === "approved-optimizations" ? "check-circle" : container.id === "rejected-optimizations" ? "x-circle" : "zap"}" class="text-muted-foreground"></i>
        </div>
        <h3 class="text-lg font-medium mb-1">No ${container.id.split("-")[0]} optimizations</h3>
        <p class="text-muted-foreground max-w-md">
          There are no ${container.id.split("-")[0]} optimizations at the moment.
        </p>
      </div>
    `
    feather.replace()
    return
  }

  container.innerHTML = optimizations
    .map((opt) => {
      const typeClass = {
        gas: "text-blockchain-blue bg-blockchain-blue/10",
        security: "text-blockchain-purple bg-blockchain-purple/10",
        feature: "text-blockchain-pink bg-blockchain-pink/10",
      }[opt.type]

      const typeLabel = {
        gas: "Gas Optimization",
        security: "Security Fix",
        feature: "Feature Enhancement",
      }[opt.type]

      const statusClass = {
        pending: "bg-blockchain-yellow/10 text-blockchain-yellow",
        approved: "bg-blockchain-green/10 text-blockchain-green",
        rejected: "bg-blockchain-red/10 text-blockchain-red",
      }[opt.status]

      const statusIcon = {
        pending: '<i data-feather="clock" class="text-blockchain-yellow"></i>',
        approved: '<i data-feather="check-circle" class="text-blockchain-green"></i>',
        rejected: '<i data-feather="x-circle" class="text-blockchain-red"></i>',
      }[opt.status]

      const statusLabel = opt.status.charAt(0).toUpperCase() + opt.status.slice(1)

      const timeLabel =
        opt.status === "pending"
          ? `Suggested ${new Date(opt.createdAt).toLocaleDateString()}`
          : opt.status === "approved"
            ? `Approved ${new Date(opt.approvedAt).toLocaleDateString()}`
            : `Rejected ${new Date(opt.rejectedAt).toLocaleDateString()}`

      return `
      <div class="ai-suggestion" data-id="${opt.id}">
        <div class="card">
          <div class="card-header">
            <div class="ai-suggestion-header">
              <div>
                <div class="ai-suggestion-title">
                  <i data-feather="zap" class="text-primary"></i>
                  ${opt.title}
                </div>
                <div class="ai-suggestion-contract">
                  For contract: <span class="font-medium">${opt.contract}</span>
                  <span class="font-mono text-xs ml-2">
                    ${opt.address.substring(0, 6)}...${opt.address.substring(opt.address.length - 4)}
                  </span>
                </div>
              </div>
              <div class="ai-suggestion-badges">
                <span class="badge badge-outline ${typeClass}">
                  ${typeLabel}
                </span>
                <span class="badge badge-outline ${statusClass}">
                  <div class="flex items-center gap-1">
                    ${statusIcon}
                    <span>${statusLabel}</span>
                  </div>
                </span>
              </div>
            </div>
          </div>
          <div class="card-content">
            <div class="ai-suggestion-description">${opt.description}</div>
            <div class="ai-suggestion-savings">${opt.estimatedSavings}</div>
            
            <button class="btn btn-outline ai-suggestion-code-toggle" data-id="${opt.id}">
              <i data-feather="code" class="mr-2"></i>
              <span>View Code Changes</span>
              <i data-feather="chevron-down" class="ml-2"></i>
            </button>
            
            <div class="ai-suggestion-code" id="code-${opt.id}">
              <div class="ai-suggestion-code-section">
                <div class="ai-suggestion-code-title">Before:</div>
                <pre class="ai-suggestion-code-block">${opt.codeChanges.before}</pre>
              </div>
              <div class="ai-suggestion-code-section">
                <div class="ai-suggestion-code-title">After:</div>
                <pre class="ai-suggestion-code-block">${opt.codeChanges.after}</pre>
              </div>
            </div>
          </div>
          <div class="card-footer">
            <div class="ai-suggestion-footer">
              <div class="ai-suggestion-time">${timeLabel}</div>
              ${
                opt.status === "pending"
                  ? `
                <div class="ai-suggestion-actions">
                  <button class="btn btn-outline btn-sm" style="color: var(--blockchain-red); border-color: rgba(239, 68, 68, 0.2);">
                    <i data-feather="x-circle" class="mr-1"></i> Reject
                  </button>
                  <button class="btn btn-outline btn-sm" style="color: var(--blockchain-green); border-color: rgba(16, 185, 129, 0.2);">
                    <i data-feather="check-circle" class="mr-1"></i> Approve
                  </button>
                </div>
              `
                  : ""
              }
            </div>
          </div>
        </div>
      </div>
    `
    })
    .join("")

  // Re-initialize feather icons
  feather.replace()

  // Add event listeners for code toggles
  container.querySelectorAll(".ai-suggestion-code-toggle").forEach((button) => {
    const id = button.getAttribute("data-id")
    const codeBlock = document.getElementById(`code-${id}`)

    button.addEventListener("click", () => {
      codeBlock.classList.toggle("open")

      // Update icon
      const icon = button.querySelector("i:last-child")
      if (codeBlock.classList.contains("open")) {
        icon.setAttribute("data-feather", "chevron-up")
      } else {
        icon.setAttribute("data-feather", "chevron-down")
      }
      feather.replace()
    })
  })
}

// Event listeners
if (optimizationSearch) {
  optimizationSearch.addEventListener("input", filterOptimizations)
}

if (typeFilter) {
  typeFilter.addEventListener("change", filterOptimizations)
}

if (statusFilter) {
  statusFilter.addEventListener("change", filterOptimizations)
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderOptimizations(mockOptimizations)
})

