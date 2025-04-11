// Contracts page JavaScript

// Mock data for contracts
const mockContracts = [
  {
    id: "1",
    name: "TokenSwap",
    address: "0x1234567890abcdef1234567890abcdef12345678",
    status: "warning",
    lastUpdated: "2 hours ago",
    description: "A token swap contract with liquidity pools and automated market making functionality.",
    network: "Ethereum Mainnet",
  },
  {
    id: "2",
    name: "NFT Marketplace",
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    status: "secure",
    lastUpdated: "1 day ago",
    description: "An NFT marketplace contract for minting, buying, and selling digital collectibles.",
    network: "Polygon",
  },
  {
    id: "3",
    name: "Staking Pool",
    address: "0x7890abcdef1234567890abcdef1234567890abcd",
    status: "pending",
    lastUpdated: "Just now",
    description: "A staking contract that allows users to earn rewards by locking their tokens.",
    network: "Arbitrum",
  },
  {
    id: "4",
    name: "Governance",
    address: "0xdef1234567890abcdef1234567890abcdef123456",
    status: "critical",
    lastUpdated: "5 hours ago",
    description: "A governance contract for decentralized decision-making and protocol upgrades.",
    network: "Ethereum Mainnet",
  },
  {
    id: "5",
    name: "Lending Protocol",
    address: "0x567890abcdef1234567890abcdef1234567890ab",
    status: "secure",
    lastUpdated: "3 days ago",
    description: "A lending protocol that allows users to borrow and lend assets with dynamic interest rates.",
    network: "Optimism",
  },
  {
    id: "6",
    name: "Yield Aggregator",
    address: "0x90abcdef1234567890abcdef1234567890abcdef",
    status: "warning",
    lastUpdated: "1 week ago",
    description:
      "A yield aggregator that automatically moves funds between different DeFi protocols to maximize returns.",
    network: "Ethereum Mainnet",
  },
]

// DOM Elements
const contractsGrid = document.getElementById("contracts-grid")
const emptyState = document.getElementById("empty-state")
const contractSearch = document.getElementById("contract-search")
const statusFilter = document.getElementById("status-filter")
const networkFilter = document.getElementById("network-filter")

// Filter contracts
function filterContracts() {
  const searchTerm = contractSearch.value.toLowerCase()
  const statusValue = statusFilter.value
  const networkValue = networkFilter.value

  const filteredContracts = mockContracts.filter((contract) => {
    const matchesSearch =
      contract.name.toLowerCase().includes(searchTerm) || contract.address.toLowerCase().includes(searchTerm)

    const matchesStatus = statusValue === "all" || contract.status === statusValue

    const matchesNetwork = networkValue === "all" || contract.network === networkValue

    return matchesSearch && matchesStatus && matchesNetwork
  })

  renderContracts(filteredContracts)
}

// Render contracts
function renderContracts(contracts) {
  if (contracts.length === 0) {
    contractsGrid.innerHTML = ""
    emptyState.style.display = "flex"
    return
  }

  emptyState.style.display = "none"

  contractsGrid.innerHTML = contracts
    .map(
      (contract) => `
    <div class="card contract-card">
      <div class="card-header">
        <div class="contract-card-header">
          <div>
            <h3 class="contract-card-title">${contract.name}</h3>
            <div class="contract-card-address">${contract.address.substring(0, 6)}...${contract.address.substring(contract.address.length - 4)}</div>
          </div>
          <div class="badge badge-outline badge-${contract.status}">
            ${contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}
          </div>
        </div>
      </div>
      <div class="card-content">
        <p class="contract-card-description">${contract.description}</p>
        <div class="contract-card-meta">
          <div class="contract-card-network">
            <i data-feather="shield" style="width: 0.75rem; height: 0.75rem;"></i>
            <span>${contract.network}</span>
          </div>
          <div class="contract-card-updated">${contract.lastUpdated}</div>
        </div>
      </div>
      <div class="card-footer">
        <div class="contract-card-actions">
          <button class="btn btn-outline btn-sm">View Details</button>
          <button class="btn btn-primary btn-sm">Analyze</button>
        </div>
      </div>
    </div>
  `,
    )
    .join("")

  // Re-initialize feather icons
  if (typeof feather !== "undefined") {
    feather.replace()
  }
}

// Event listeners
if (contractSearch) {
  contractSearch.addEventListener("input", filterContracts)
}

if (statusFilter) {
  statusFilter.addEventListener("change", filterContracts)
}

if (networkFilter) {
  networkFilter.addEventListener("change", filterContracts)
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderContracts(mockContracts)
})

