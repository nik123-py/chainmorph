"use client"

import { useState } from "react"
import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useWeb3 } from "@/providers/web3-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export function Header() {
  const { connect, disconnect, account, isConnected, isConnecting } = useWeb3()
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New AI optimization available",
      description: "Your TokenSwap contract has a potential optimization",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      title: "Security alert resolved",
      description: "The vulnerability in your NFT contract has been fixed",
      time: "1 hour ago",
      unread: false,
    },
  ])

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((notification) => (notification.id === id ? { ...notification, unread: false } : notification)),
    )
  }

  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-card/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="hidden md:block w-64">{/* Empty space to align with sidebar */}</div>

        <div className="flex items-center gap-4 md:gap-6 flex-1 justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search contracts, addresses..."
              className="w-full bg-background pl-8 focus-visible:ring-primary"
            />
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <Badge
                      className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-primary text-[10px]"
                      variant="default"
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {notifications.length > 0 ? (
                  notifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification.id}
                      className="flex flex-col items-start p-3 cursor-pointer"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-center w-full">
                        <span className="font-medium">{notification.title}</span>
                        {notification.unread && (
                          <Badge className="ml-auto" variant="default">
                            New
                          </Badge>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground mt-1">{notification.description}</span>
                      <span className="text-xs text-muted-foreground mt-2">{notification.time}</span>
                    </DropdownMenuItem>
                  ))
                ) : (
                  <div className="py-3 px-4 text-center text-muted-foreground">No new notifications</div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {isConnected ? (
              <Button variant="outline" onClick={disconnect} className="hidden md:flex">
                Disconnect Wallet
              </Button>
            ) : (
              <Button
                onClick={connect}
                disabled={isConnecting}
                className="bg-gradient-to-r from-blockchain-blue via-blockchain-purple to-blockchain-pink text-white hover:opacity-90 transition-opacity"
              >
                {isConnecting ? "Connecting..." : "Connect Wallet"}
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

