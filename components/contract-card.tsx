import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

type ContractStatus = "secure" | "warning" | "critical" | "pending"

interface ContractCardProps {
  id: string
  name: string
  address: string
  status: ContractStatus
  lastUpdated: string
  description: string
  network: string
}

export function ContractCard({ id, name, address, status, lastUpdated, description, network }: ContractCardProps) {
  const getStatusDetails = (status: ContractStatus) => {
    switch (status) {
      case "secure":
        return {
          label: "Secure",
          color: "text-blockchain-green",
          bgColor: "bg-blockchain-green/10",
          icon: CheckCircle,
        }
      case "warning":
        return {
          label: "Warning",
          color: "text-blockchain-yellow",
          bgColor: "bg-blockchain-yellow/10",
          icon: AlertTriangle,
        }
      case "critical":
        return {
          label: "Critical",
          color: "text-blockchain-red",
          bgColor: "bg-blockchain-red/10",
          icon: AlertTriangle,
        }
      case "pending":
        return {
          label: "Pending",
          color: "text-muted-foreground",
          bgColor: "bg-muted/50",
          icon: Clock,
        }
    }
  }

  const statusDetails = getStatusDetails(status)

  return (
    <Card className="overflow-hidden gradient-border transition-all duration-300 hover:shadow-md">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg font-bold">{name}</CardTitle>
            <CardDescription className="mt-1 font-mono text-xs">
              {address.substring(0, 10)}...{address.substring(address.length - 8)}
            </CardDescription>
          </div>
          <Badge
            variant="outline"
            className={cn("flex items-center gap-1 px-2 py-1", statusDetails.color, statusDetails.bgColor)}
          >
            <statusDetails.icon className="h-3 w-3" />
            <span>{statusDetails.label}</span>
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{network}</span>
          </div>
          <span className="text-xs text-muted-foreground">Updated {lastUpdated}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-2">
        <Button variant="outline" size="sm">
          View Details
        </Button>
        <Button variant="default" size="sm">
          Analyze
        </Button>
      </CardFooter>
    </Card>
  )
}

