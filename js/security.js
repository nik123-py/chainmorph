// Security Analysis page JavaScript

// Mock data for security issues
const mockSecurityIssues = [
  {
    id: "1",
    title: "Reentrancy Vulnerability",
    contract: "Governance",
    address: "0xdef1234567890abcdef1234567890abcdef123456",
    severity: "critical",
    status: "open",
    detectedAt: "2023-07-15T10:30:00Z",
    description: "The withdraw function is vulnerable to reentrancy attacks, allowing potential fund drainage.",
  },
  {
    id: "2",
    title: "Integer Overflow",
    contract: "TokenSwap",
    address: "0x1234567890abcdef1234567890abcdef12345678",
    severity: "high",
    status: "open",
    detectedAt: "2023-07-16T14:20:00Z",
    description: "Potential integer overflow in the _transfer function when handling large token amounts.",
  },
  {
    id: "3",
    title: "Unchecked External Call",
    contract: "NFT Marketplace",
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    severity: "medium",
    status: "fixed",
    detectedAt: "2023-07-10T09:15:00Z",
    fixedAt: "2023-07-12T11:30:00Z",
    description: "External call result is not checked, potentially leading to silent failures.",
  },
  {
    id: "4",
    title: "Timestamp Dependence",
    contract: "Staking Pool",
    address: "0x7890abcdef1234567890abcdef1234567890abcd",
    severity: "low",
    status: "open",
    detectedAt: "2023-07-17T16:45:00Z",
    description: "Contract relies on block.timestamp for critical logic, which can be manipulated by miners.",
  },
  {
    id: "5",
    title: "Access Control Issue",
    contract: "Lending Protocol",
    address: "0x567890abcdef1234567890abcdef1234567890ab",
    severity: "high",
    status: "fixed",
    detectedAt: "2023-07-05T13:10:00Z",
    fixedAt: "2023-07-07T09:20:00Z",
    description: "Missing access control in critical functions allows unauthorized calls.",
  },
]

// DOM Elements
const securityIssuesTable = document.getElementById("security-issues-table")
const securitySearch = document.getElementById("security-search")
const severityFilter = document.getElementById("severity-filter")
const statusFilter = document.getElementById("status-filter")

// Filter security issues
function filterSecurityIssues() {
  const searchTerm = securitySearch.value.toLowerCase()
  const severityValue = severityFilter.value
  const statusValue = statusFilter.value

  const filteredIssues = mockSecurityIssues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm) ||
      issue.contract.toLowerCase().includes(searchTerm) ||
      issue.address.toLowerCase().includes(searchTerm)

    const matchesSeverity = severityValue === "all" || issue.severity === severityValue

    const matchesStatus = statusValue === "all" || issue.status === statusValue

    return matchesSearch && matchesSeverity && matchesStatus
  })

  renderSecurityIssues(filteredIssues)
}

// Render security issues
function renderSecurityIssues(issues) {
  const tbody = securityIssuesTable.querySelector("tbody")

  if (issues.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-4">
          <div class="text-muted-foreground">No security issues found</div>
        </td>
      </tr>
    `
    return
  }

  tbody.innerHTML = issues
    .map((issue) => {
      const severityClass = {
        critical: "badge-critical",
        high: "badge-warning",
        medium: "text-blockchain-blue bg-blockchain-blue/10",
        low: "badge-secure",
      }[issue.severity]

      const statusIcon = {
        open: '<i data-feather="alert-triangle" class="text-blockchain-yellow"></i>',
        fixed: '<i data-feather="check-circle" class="text-blockchain-green"></i>',
        in_progress: '<i data-feather="clock" class="text-blockchain-blue"></i>',
      }[issue.status]

      const statusText = {
        open: "Open",
        fixed: "Fixed",
        in_progress: "In Progress",
      }[issue.status]

      return `
      <tr>
        <td class="font-medium">${issue.title}</td>
        <td>
          <div class="flex flex-col">
            <span>${issue.contract}</span>
            <span class="text-xs text-muted-foreground font-mono">
              ${issue.address.substring(0, 6)}...${issue.address.substring(issue.address.length - 4)}
            </span>
          </div>
        </td>
        <td>
          <span class="badge badge-outline ${severityClass}">
            ${issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
          </span>
        </td>
        <td>
          <div class="flex items-center gap-1">
            ${statusIcon}
            <span>${statusText}</span>
          </div>
        </td>
        <td>
          ${new Date(issue.detectedAt).toLocaleDateString()}
        </td>
        <td class="table-cell-right">
          <button class="btn btn-outline btn-sm">View Details</button>
        </td>
      </tr>
    `
    })
    .join("")

  // Re-initialize feather icons
  if (typeof feather !== "undefined") {
    feather.replace()
  }
}

// Event listeners
if (securitySearch) {
  securitySearch.addEventListener("input", filterSecurityIssues)
}

if (severityFilter) {
  severityFilter.addEventListener("change", filterSecurityIssues)
}

if (statusFilter) {
  statusFilter.addEventListener("change", filterSecurityIssues)
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderSecurityIssues(mockSecurityIssues)
})

