"use client"

import { useState } from "react"
import { Shield, AlertTriangle, CheckCircle, Clock, Search, Filter, Download } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Mock data for security analysis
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

export default function SecurityAnalysisPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredIssues = mockSecurityIssues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.contract.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.address.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSeverity = severityFilter === "all" || issue.severity === severityFilter

    const matchesStatus = statusFilter === "all" || issue.status === statusFilter

    return matchesSearch && matchesSeverity && matchesStatus
  })

  // Calculate security stats
  const totalIssues = mockSecurityIssues.length
  const criticalIssues = mockSecurityIssues.filter((i) => i.severity === "critical").length
  const highIssues = mockSecurityIssues.filter((i) => i.severity === "high").length
  const mediumIssues = mockSecurityIssues.filter((i) => i.severity === "medium").length
  const lowIssues = mockSecurityIssues.filter((i) => i.severity === "low").length
  const fixedIssues = mockSecurityIssues.filter((i) => i.status === "fixed").length
  const securityScore = Math.round(
    ((totalIssues - (criticalIssues * 1.0 + highIssues * 0.7 + mediumIssues * 0.4 + lowIssues * 0.1)) / totalIssues) *
      100,
  )

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-blockchain-red bg-blockchain-red/10"
      case "high":
        return "text-blockchain-yellow bg-blockchain-yellow/10"
      case "medium":
        return "text-blockchain-blue bg-blockchain-blue/10"
      case "low":
        return "text-blockchain-green bg-blockchain-green/10"
      default:
        return "text-muted-foreground bg-muted"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertTriangle className="h-4 w-4 text-blockchain-yellow" />
      case "fixed":
        return <CheckCircle className="h-4 w-4 text-blockchain-green" />
      case "in_progress":
        return <Clock className="h-4 w-4 text-blockchain-blue" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="container px-4 py-6 md:px-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Security Analysis</h1>
              <p className="text-muted-foreground">
                Monitor and resolve security vulnerabilities in your smart contracts
              </p>
            </div>
            <Button className="bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink text-white hover:opacity-90 transition-opacity">
              <Shield className="mr-2 h-4 w-4" /> Run New Analysis
            </Button>
          </div>

          {/* Security Overview */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Security Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{securityScore}%</span>
                    <Badge
                      variant="outline"
                      className={
                        securityScore > 80
                          ? "text-blockchain-green bg-blockchain-green/10"
                          : securityScore > 60
                            ? "text-blockchain-blue bg-blockchain-blue/10"
                            : securityScore > 40
                              ? "text-blockchain-yellow bg-blockchain-yellow/10"
                              : "text-blockchain-red bg-blockchain-red/10"
                      }
                    >
                      {securityScore > 80
                        ? "Good"
                        : securityScore > 60
                          ? "Moderate"
                          : securityScore > 40
                            ? "Needs Attention"
                            : "Critical"}
                    </Badge>
                  </div>
                  <Progress
                    value={securityScore}
                    className="h-2"
                    indicatorClassName={
                      securityScore > 80
                        ? "bg-blockchain-green"
                        : securityScore > 60
                          ? "bg-blockchain-blue"
                          : securityScore > 40
                            ? "bg-blockchain-yellow"
                            : "bg-blockchain-red"
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Issues by Severity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blockchain-red">Critical</span>
                    <span className="text-xs font-medium">{criticalIssues}</span>
                  </div>
                  <Progress
                    value={(criticalIssues / totalIssues) * 100}
                    className="h-1 bg-muted"
                    indicatorClassName="bg-blockchain-red"
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blockchain-yellow">High</span>
                    <span className="text-xs font-medium">{highIssues}</span>
                  </div>
                  <Progress
                    value={(highIssues / totalIssues) * 100}
                    className="h-1 bg-muted"
                    indicatorClassName="bg-blockchain-yellow"
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blockchain-blue">Medium</span>
                    <span className="text-xs font-medium">{mediumIssues}</span>
                  </div>
                  <Progress
                    value={(mediumIssues / totalIssues) * 100}
                    className="h-1 bg-muted"
                    indicatorClassName="bg-blockchain-blue"
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-blockchain-green">Low</span>
                    <span className="text-xs font-medium">{lowIssues}</span>
                  </div>
                  <Progress
                    value={(lowIssues / totalIssues) * 100}
                    className="h-1 bg-muted"
                    indicatorClassName="bg-blockchain-green"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Resolution Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">
                      {fixedIssues}/{totalIssues}
                    </span>
                    <span className="text-xs text-muted-foreground">Issues Fixed</span>
                  </div>
                  <Progress value={(fixedIssues / totalIssues) * 100} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{Math.round((fixedIssues / totalIssues) * 100)}% Complete</span>
                    <span>{totalIssues - fixedIssues} Remaining</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Last Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="text-2xl font-bold">12 hours ago</div>
                  <div className="text-xs text-muted-foreground">Next scheduled: 12 hours from now</div>
                  <Button variant="outline" size="sm" className="mt-2">
                    <Download className="mr-2 h-3 w-3" /> Export Report
                  </Button>
                </div>
              </CardContent>
            </Card>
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
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[150px]">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    <SelectValue placeholder="Severity" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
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
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="fixed">Fixed</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Security Issues Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Issue</TableHead>
                    <TableHead>Contract</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Detected</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredIssues.map((issue) => (
                    <TableRow key={issue.id}>
                      <TableCell className="font-medium">{issue.title}</TableCell>
                      <TableCell>
                        <div className="flex flex-col">
                          <span>{issue.contract}</span>
                          <span className="text-xs text-muted-foreground font-mono">
                            {issue.address.substring(0, 6)}...{issue.address.substring(issue.address.length - 4)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getSeverityColor(issue.severity)}>
                          {issue.severity.charAt(0).toUpperCase() + issue.severity.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(issue.status)}
                          <span>
                            {issue.status === "open"
                              ? "Open"
                              : issue.status === "fixed"
                                ? "Fixed"
                                : issue.status === "in_progress"
                                  ? "In Progress"
                                  : issue.status}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(issue.detectedAt).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}

