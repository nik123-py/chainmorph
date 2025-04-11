"use client"

import { useState } from "react"
import { Zap, Check, X, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

interface AISuggestionProps {
  id: string
  title: string
  description: string
  contractName: string
  contractAddress: string
  severity: "high" | "medium" | "low"
  type: "optimization" | "security" | "gas"
  codeChanges: {
    before: string
    after: string
  }
  createdAt: string
}

export function AISuggestion({
  id,
  title,
  description,
  contractName,
  contractAddress,
  severity,
  type,
  codeChanges,
  createdAt,
}: AISuggestionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<"pending" | "approved" | "rejected">("pending")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-blockchain-red/10 text-blockchain-red"
      case "medium":
        return "bg-blockchain-yellow/10 text-blockchain-yellow"
      case "low":
        return "bg-blockchain-green/10 text-blockchain-green"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "optimization":
        return "bg-blockchain-blue/10 text-blockchain-blue"
      case "security":
        return "bg-blockchain-purple/10 text-blockchain-purple"
      case "gas":
        return "bg-blockchain-pink/10 text-blockchain-pink"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card
      className={`border ${status === "approved" ? "border-blockchain-green/30" : status === "rejected" ? "border-blockchain-red/30" : "border-border"}`}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Zap className="h-5 w-5 text-primary" />
              {title}
            </CardTitle>
            <CardDescription className="mt-1">
              For contract: <span className="font-medium">{contractName}</span>
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className={getSeverityColor(severity)}>
              {severity} severity
            </Badge>
            <Badge variant="outline" className={getTypeColor(type)}>
              {type}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger asChild>
            <Button variant="outline" size="sm" className="w-full flex justify-between">
              <span>View Code Changes</span>
              {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4 space-y-4">
            <div>
              <h4 className="text-sm font-medium mb-2">Before:</h4>
              <pre className="bg-secondary/50 p-3 rounded-md text-xs overflow-x-auto">
                <code>{codeChanges.before}</code>
              </pre>
            </div>
            <div>
              <h4 className="text-sm font-medium mb-2">After:</h4>
              <pre className="bg-secondary/50 p-3 rounded-md text-xs overflow-x-auto">
                <code>{codeChanges.after}</code>
              </pre>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
      <CardFooter className="flex justify-between pt-2 border-t">
        <div className="text-xs text-muted-foreground">Suggested {createdAt}</div>
        {status === "pending" ? (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-blockchain-red border-blockchain-red/20 hover:bg-blockchain-red/10"
              onClick={() => setStatus("rejected")}
            >
              <X className="h-4 w-4 mr-1" /> Reject
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-blockchain-green border-blockchain-green/20 hover:bg-blockchain-green/10"
              onClick={() => setStatus("approved")}
            >
              <Check className="h-4 w-4 mr-1" /> Approve
            </Button>
          </div>
        ) : (
          <Badge variant={status === "approved" ? "default" : "destructive"}>
            {status === "approved" ? "Approved" : "Rejected"}
          </Badge>
        )}
      </CardFooter>
    </Card>
  )
}

