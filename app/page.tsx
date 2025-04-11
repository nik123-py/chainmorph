"use client"

import { useEffect, useState } from "react"
import { Shield, Zap, Code2, AlertTriangle } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { ContractCard } from "@/components/contract-card"
import { AISuggestion } from "@/components/ai-suggestion"
import { StatsCard } from "@/components/stats-card"
import { Button } from "@/components/ui/button"
import { useWeb3 } from "@/providers/web3-provider"

// Mock data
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
]

const mockSuggestions = [
  {
    id: "1",
    title: "Optimize Gas Usage in Transfer Function",
    description:
      "The current implementation of the transfer function uses excessive gas. This optimization reduces gas consumption by 30% by eliminating redundant storage operations.",
    contractName: "TokenSwap",
    contractAddress: "0x1234567890abcdef1234567890abcdef12345678",
    severity: "medium" as const,
    type: "optimization" as const,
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
    createdAt: "2 hours ago",
  },
  {
    id: "2",
    title: "Fix Reentrancy Vulnerability",
    description:
      "A critical reentrancy vulnerability was detected in the withdraw function. This fix implements the checks-effects-interactions pattern to prevent reentrancy attacks.",
    contractName: "Governance",
    contractAddress: "0xdef1234567890abcdef1234567890abcdef123456",
    severity: "high" as const,
    type: "security" as const,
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
    createdAt: "5 hours ago",
  },
]

export default function Dashboard() {
  const { isConnected, connect } = useWeb3()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="container px-4 py-6 md:px-6 md:py-8">
          {!isConnected ? (
            <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
              <div className="mb-6 w-16 h-16 rounded-full bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink p-1 animate-pulse">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h1 className="text-2xl font-bold mb-2">Welcome to ChainMorph</h1>
              <p className="text-muted-foreground max-w-md mb-6">
                Connect your wallet to access the AI-powered smart contract monitoring dashboard
              </p>
              <Button
                onClick={connect}
                className="bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink text-white hover:opacity-90 transition-opacity"
              >
                Connect Wallet
              </Button>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
                <p className="text-muted-foreground">
                  Monitor and optimize your smart contracts with AI-powered analysis
                </p>
              </div>

              {/* Stats */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <StatsCard
                  title="Total Contracts"
                  value={isLoading ? "..." : "12"}
                  icon={<Code2 className="h-5 w-5 text-blockchain-blue" />}
                  description="Deployed across 3 networks"
                  trend={{ value: 20, isPositive: true }}
                />
                <StatsCard
                  title="Security Score"
                  value={isLoading ? "..." : "87%"}
                  icon={<Shield className="h-5 w-5 text-blockchain-purple" />}
                  description="Based on latest analysis"
                  trend={{ value: 5, isPositive: true }}
                />
                <StatsCard
                  title="AI Optimizations"
                  value={isLoading ? "..." : "7"}
                  icon={<Zap className="h-5 w-5 text-blockchain-pink" />}
                  description="Pending approval"
                  trend={{ value: 2, isPositive: true }}
                />
                <StatsCard
                  title="Active Alerts"
                  value={isLoading ? "..." : "3"}
                  icon={<AlertTriangle className="h-5 w-5 text-blockchain-yellow" />}
                  description="2 high, 1 medium severity"
                  trend={{ value: 1, isPositive: false }}
                />
              </div>

              {/* Recent Contracts */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Recent Contracts</h2>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {isLoading
                    ? Array(4)
                        .fill(0)
                        .map((_, i) => <div key={i} className="h-[200px] rounded-lg bg-card animate-pulse" />)
                    : mockContracts.map((contract) => <ContractCard key={contract.id} {...contract} />)}
                </div>
              </div>

              {/* AI Suggestions */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">AI Suggestions</h2>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
                <div className="space-y-4">
                  {isLoading
                    ? Array(2)
                        .fill(0)
                        .map((_, i) => <div key={i} className="h-[200px] rounded-lg bg-card animate-pulse" />)
                    : mockSuggestions.map((suggestion) => <AISuggestion key={suggestion.id} {...suggestion} />)}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  )
}

