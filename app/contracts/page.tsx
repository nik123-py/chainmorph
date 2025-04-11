"use client"

import { useState } from "react"
import { PlusCircle, Filter, ArrowUpDown } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ContractCard } from "@/components/contract-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"

// Mock data - expanded from the dashboard
const mockContracts = [
  {
    id: "1",
    name: "TokenSwap",
    address: "0x1234567890abcdef1234567890abcdef12345678",
    status: "warning" as const,
    lastUpdated: "2 hours ago",
    description: "A token swap contract with liquidity pools and automated market making functionality.",
    network: "Ethereum Mainnet",
  },
  {
    id: "2",
    name: "NFT Marketplace",
    address: "0xabcdef1234567890abcdef1234567890abcdef12",
    status: "secure" as const,
    lastUpdated: "1 day ago",
    description: "An NFT marketplace contract for minting, buying, and selling digital collectibles.",
    network: "Polygon",
  },
  {
    id: "3",
    name: "Staking Pool",
    address: "0x7890abcdef1234567890abcdef1234567890abcd",
    status: "pending" as const,
    lastUpdated: "Just now",
    description: "A staking contract that allows users to earn rewards by locking their tokens.",
    network: "Arbitrum",
  },
  {
    id: "4",
    name: "Governance",
    address: "0xdef1234567890abcdef1234567890abcdef123456",
    status: "critical" as const,
    lastUpdated: "5 hours ago",
    description: "A governance contract for decentralized decision-making and protocol upgrades.",
    network: "Ethereum Mainnet",
  },
  {
    id: "5",
    name: "Lending Protocol",
    address: "0x567890abcdef1234567890abcdef1234567890ab",
    status: "secure" as const,
    lastUpdated: "3 days ago",
    description: "A lending protocol that allows users to borrow and lend assets with dynamic interest rates.",
    network: "Optimism",
  },
  {
    id: "6",
    name: "Yield Aggregator",
    address: "0x90abcdef1234567890abcdef1234567890abcdef",
    status: "warning" as const,
    lastUpdated: "1 week ago",
    description:
      "A yield aggregator that automatically moves funds between different DeFi protocols to maximize returns.",
    network: "Ethereum Mainnet",
  },
]

export default function ContractsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [networkFilter, setNetworkFilter] = useState("all")

  const filteredContracts = mockContracts.filter((contract) => {
    const matchesSearch =
      contract.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.address.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || contract.status === statusFilter

    const matchesNetwork = networkFilter === "all" || contract.network === networkFilter

    return matchesSearch && matchesStatus && matchesNetwork
  })

  const networks = Array.from(new Set(mockContracts.map((c) => c.network)))

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="container px-4 py-6 md:px-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Smart Contracts</h1>
              <p className="text-muted-foreground">Manage and monitor your deployed smart contracts</p>
            </div>
            <Button className="bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink text-white hover:opacity-90 transition-opacity">
              <PlusCircle className="mr-2 h-4 w-4" /> Deploy New Contract
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1">
              <Input
                placeholder="Search by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Filter by status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="secure">Secure</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>

              <Select value={networkFilter} onValueChange={setNetworkFilter}>
                <SelectTrigger className="w-[180px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Filter by network" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Networks</SelectItem>
                  {networks.map((network) => (
                    <SelectItem key={network} value={network}>
                      {network}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button variant="outline" size="icon">
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Contracts Grid */}
          {filteredContracts.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredContracts.map((contract) => (
                <ContractCard key={contract.id} {...contract} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="rounded-full bg-muted p-3 mb-4">
                <Filter className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium mb-1">No contracts found</h3>
              <p className="text-muted-foreground max-w-md">
                No contracts match your current filters. Try adjusting your search or filters.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

