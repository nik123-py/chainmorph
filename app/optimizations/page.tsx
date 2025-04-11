"use client"

import { useState } from "react"
import {
  Zap,
  Search,
  Filter,
  ArrowUpDown,
  CheckCircle,
  XCircle,
  Clock,
  Code,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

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

export default function OptimizationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({})

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const filteredOptimizations = mockOptimizations.filter((opt) => {
    const matchesSearch =
      opt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opt.contract.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opt.address.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || opt.type === typeFilter

    const matchesStatus = statusFilter === "all" || opt.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  // Group optimizations by status
  const pendingOptimizations = filteredOptimizations.filter((opt) => opt.status === "pending")
  const approvedOptimizations = filteredOptimizations.filter((opt) => opt.status === "approved")
  const rejectedOptimizations = filteredOptimizations.filter((opt) => opt.status === "rejected")

  const getTypeColor = (type: string) => {
    switch (type) {
      case "gas":
        return "text-blockchain-blue bg-blockchain-blue/10"
      case "security":
        return "text-blockchain-purple bg-blockchain-purple/10"
      case "feature":
        return "text-blockchain-pink bg-blockchain-pink/10"
      default:
        return "text-muted-foreground bg-muted"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-blockchain-yellow" />
      case "approved":
        return <CheckCircle className="h-4 w-4 text-blockchain-green" />
      case "rejected":
        return <XCircle className="h-4 w-4 text-blockchain-red" />
      default:
        return null
    }
  }

  const OptimizationCard = ({ optimization }: { optimization: (typeof mockOptimizations)[0] }) => (
    <Collapsible open={openItems[optimization.id]} onOpenChange={() => toggleItem(optimization.id)} className="mb-4">
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg font-medium flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                {optimization.title}
              </CardTitle>
              <CardDescription className="mt-1">
                For contract: <span className="font-medium">{optimization.contract}</span>
                <span className="font-mono text-xs ml-2">
                  {optimization.address.substring(0, 6)}...
                  {optimization.address.substring(optimization.address.length - 4)}
                </span>
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className={getTypeColor(optimization.type)}>
                {optimization.type === "gas"
                  ? "Gas Optimization"
                  : optimization.type === "security"
                    ? "Security Fix"
                    : optimization.type === "feature"
                      ? "Feature Enhancement"
                      : optimization.type}
              </Badge>
              <Badge
                variant={
                  optimization.status === "approved"
                    ? "default"
                    : optimization.status === "rejected"
                      ? "destructive"
                      : "outline"
                }
                className={optimization.status === "pending" ? "bg-blockchain-yellow/10 text-blockchain-yellow" : ""}
              >
                <div className="flex items-center gap-1">
                  {getStatusIcon(optimization.status)}
                  <span>{optimization.status.charAt(0).toUpperCase() + optimization.status.slice(1)}</span>
                </div>
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm text-muted-foreground">{optimization.description}</div>
            <div className="text-sm font-medium text-blockchain-green">{optimization.estimatedSavings}</div>
          </div>

          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm" className="w-full mt-2">
              <Code className="mr-2 h-4 w-4" />
              {openItems[optimization.id] ? "Hide Code Changes" : "View Code Changes"}
              {openItems[optimization.id] ? (
                <ChevronUp className="ml-2 h-4 w-4" />
              ) : (
                <ChevronDown className="ml-2 h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
        </CardContent>

        <CollapsibleContent>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Before:</h4>
                <pre className="bg-secondary/50 p-3 rounded-md text-xs overflow-x-auto">
                  <code>{optimization.codeChanges.before}</code>
                </pre>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">After:</h4>
                <pre className="bg-secondary/50 p-3 rounded-md text-xs overflow-x-auto">
                  <code>{optimization.codeChanges.after}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </CollapsibleContent>

        <CardFooter className="flex justify-between pt-2 border-t">
          <div className="text-xs text-muted-foreground">
            {optimization.status === "pending"
              ? `Suggested ${new Date(optimization.createdAt).toLocaleDateString()}`
              : optimization.status === "approved"
                ? `Approved ${new Date(optimization.approvedAt!).toLocaleDateString()}`
                : `Rejected ${new Date(optimization.rejectedAt!).toLocaleDateString()}`}
          </div>
          {optimization.status === "pending" && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-blockchain-red border-blockchain-red/20 hover:bg-blockchain-red/10"
              >
                <XCircle className="h-4 w-4 mr-1" /> Reject
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-blockchain-green border-blockchain-green/20 hover:bg-blockchain-green/10"
              >
                <CheckCircle className="h-4 w-4 mr-1" /> Approve
              </Button>
            </div>
          )}
        </CardFooter>
      </Card>
    </Collapsible>
  )

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="container px-4 py-6 md:px-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">AI Optimizations</h1>
              <p className="text-muted-foreground">
                Review and apply AI-suggested optimizations for your smart contracts
              </p>
            </div>
            <Button className="bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink text-white hover:opacity-90 transition-opacity">
              <Zap className="mr-2 h-4 w-4" /> Generate New Optimizations
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search by title, contract, or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
                icon={<Search className="h-4 w-4" />}
              />
            </div>
            <div className="flex gap-2">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Optimization Type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="gas">Gas Optimization</SelectItem>
                  <SelectItem value="security">Security Fix</SelectItem>
                  <SelectItem value="feature">Feature Enhancement</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon">
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Optimizations Tabs */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="all">All ({filteredOptimizations.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingOptimizations.length})</TabsTrigger>
              <TabsTrigger value="approved">Approved ({approvedOptimizations.length})</TabsTrigger>
              <TabsTrigger value="rejected">Rejected ({rejectedOptimizations.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {filteredOptimizations.length > 0 ? (
                filteredOptimizations.map((optimization) => (
                  <OptimizationCard key={optimization.id} optimization={optimization} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-muted p-3 mb-4">
                    <Zap className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No optimizations found</h3>
                  <p className="text-muted-foreground max-w-md">
                    No optimizations match your current filters. Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="pending" className="space-y-4">
              {pendingOptimizations.length > 0 ? (
                pendingOptimizations.map((optimization) => (
                  <OptimizationCard key={optimization.id} optimization={optimization} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-muted p-3 mb-4">
                    <Clock className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No pending optimizations</h3>
                  <p className="text-muted-foreground max-w-md">There are no pending optimizations at the moment.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="approved" className="space-y-4">
              {approvedOptimizations.length > 0 ? (
                approvedOptimizations.map((optimization) => (
                  <OptimizationCard key={optimization.id} optimization={optimization} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-muted p-3 mb-4">
                    <CheckCircle className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No approved optimizations</h3>
                  <p className="text-muted-foreground max-w-md">There are no approved optimizations at the moment.</p>
                </div>
              )}
            </TabsContent>

            <TabsContent value="rejected" className="space-y-4">
              {rejectedOptimizations.length > 0 ? (
                rejectedOptimizations.map((optimization) => (
                  <OptimizationCard key={optimization.id} optimization={optimization} />
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="rounded-full bg-muted p-3 mb-4">
                    <XCircle className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-1">No rejected optimizations</h3>
                  <p className="text-muted-foreground max-w-md">There are no rejected optimizations at the moment.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

