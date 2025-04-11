"use client"

import { useState } from "react"
import { SettingsIcon, Save, User, Shield, Bell, Moon, Sun, Laptop } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useTheme } from "@/providers/theme-provider"

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [isLoading, setIsLoading] = useState(false)

  // Mock user settings
  const [userSettings, setUserSettings] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    bio: "Blockchain developer and smart contract enthusiast",
    notifyOnSecurityIssues: true,
    notifyOnOptimizations: true,
    notifyOnDeployments: false,
    autoApproveMinorOptimizations: false,
    defaultNetwork: "ethereum",
    apiKey: "sk_test_abcdefghijklmnopqrstuvwxyz",
    gasPrice: "medium",
    zkProofLevel: "high",
    aiModelVersion: "gpt-4",
  })

  const handleSave = (section: string) => {
    setIsLoading(true)
    // Simulate API call
    if (typeof window !== "undefined") {
      setTimeout(() => {
        setIsLoading(false)
        // Show success message or handle errors
      }, 1000)
    }
  }

  const handleChange = (field: string, value: any) => {
    setUserSettings((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="md:ml-64">
        <Header />
        <main className="container px-4 py-6 md:px-6 md:py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Settings</h1>
              <p className="text-muted-foreground">Manage your account and application preferences</p>
            </div>
          </div>

          <Tabs defaultValue="account" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="account">
                <User className="h-4 w-4 mr-2" />
                Account
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
              <TabsTrigger value="preferences">
                <SettingsIcon className="h-4 w-4 mr-2" />
                Preferences
              </TabsTrigger>
            </TabsList>

            {/* Account Settings */}
            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>Update your account details and public profile</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" value={userSettings.name} onChange={(e) => handleChange("name", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userSettings.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={userSettings.bio}
                      onChange={(e) => handleChange("bio", e.target.value)}
                      rows={4}
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={() => handleSave("account")} disabled={isLoading}>
                    {isLoading ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" /> Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>Manage your API keys and security preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="apiKey">API Key</Label>
                    <div className="flex">
                      <Input
                        id="apiKey"
                        type="password"
                        value={userSettings.apiKey}
                        onChange={(e) => handleChange("apiKey", e.target.value)}
                        className="flex-1 rounded-r-none"
                      />
                      <Button variant="outline" className="rounded-l-none">
                        Regenerate
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      This key allows API access to your account. Keep it secure.
                    </p>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">ZK-Proof Verification Level</h3>
                    <p className="text-sm text-muted-foreground">
                      Set the level of Zero-Knowledge Proof verification for contract modifications
                    </p>
                    <Select
                      value={userSettings.zkProofLevel}
                      onValueChange={(value) => handleChange("zkProofLevel", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select verification level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (Faster, less secure)</SelectItem>
                        <SelectItem value="medium">Medium (Balanced)</SelectItem>
                        <SelectItem value="high">High (Slower, most secure)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Two-Factor Authentication</h3>
                        <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                      </div>
                      <Button variant="outline">Enable</Button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={() => handleSave("security")} disabled={isLoading}>
                    {isLoading ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" /> Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Control when and how you receive notifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Email Notifications</h3>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="notify-security">Security Issues</Label>
                        <p className="text-sm text-muted-foreground">Receive alerts about security vulnerabilities</p>
                      </div>
                      <Switch
                        id="notify-security"
                        checked={userSettings.notifyOnSecurityIssues}
                        onCheckedChange={(checked) => handleChange("notifyOnSecurityIssues", checked)}
                      />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="notify-optimizations">AI Optimizations</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive notifications about new optimization suggestions
                        </p>
                      </div>
                      <Switch
                        id="notify-optimizations"
                        checked={userSettings.notifyOnOptimizations}
                        onCheckedChange={(checked) => handleChange("notifyOnOptimizations", checked)}
                      />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="notify-deployments">Contract Deployments</Label>
                        <p className="text-sm text-muted-foreground">
                          Receive notifications when contracts are deployed
                        </p>
                      </div>
                      <Switch
                        id="notify-deployments"
                        checked={userSettings.notifyOnDeployments}
                        onCheckedChange={(checked) => handleChange("notifyOnDeployments", checked)}
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Automation</h3>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="auto-approve">Auto-approve Minor Optimizations</Label>
                        <p className="text-sm text-muted-foreground">Automatically approve low-risk optimizations</p>
                      </div>
                      <Switch
                        id="auto-approve"
                        checked={userSettings.autoApproveMinorOptimizations}
                        onCheckedChange={(checked) => handleChange("autoApproveMinorOptimizations", checked)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={() => handleSave("notifications")} disabled={isLoading}>
                    {isLoading ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" /> Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>

            {/* Preferences Settings */}
            <TabsContent value="preferences">
              <Card>
                <CardHeader>
                  <CardTitle>Application Preferences</CardTitle>
                  <CardDescription>Customize your application experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Appearance</h3>

                    <div className="space-y-2">
                      <Label>Theme</Label>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant={theme === "light" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setTheme("light")}
                          className="w-24"
                        >
                          <Sun className="mr-2 h-4 w-4" /> Light
                        </Button>
                        <Button
                          variant={theme === "dark" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setTheme("dark")}
                          className="w-24"
                        >
                          <Moon className="mr-2 h-4 w-4" /> Dark
                        </Button>
                        <Button
                          variant={theme === "system" ? "default" : "outline"}
                          size="sm"
                          onClick={() => setTheme("system")}
                          className="w-24"
                        >
                          <Laptop className="mr-2 h-4 w-4" /> System
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Blockchain Settings</h3>

                    <div className="space-y-2">
                      <Label htmlFor="default-network">Default Network</Label>
                      <Select
                        value={userSettings.defaultNetwork}
                        onValueChange={(value) => handleChange("defaultNetwork", value)}
                      >
                        <SelectTrigger id="default-network">
                          <SelectValue placeholder="Select default network" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ethereum">Ethereum Mainnet</SelectItem>
                          <SelectItem value="polygon">Polygon</SelectItem>
                          <SelectItem value="arbitrum">Arbitrum</SelectItem>
                          <SelectItem value="optimism">Optimism</SelectItem>
                          <SelectItem value="bsc">Binance Smart Chain</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="gas-price">Default Gas Price</Label>
                      <Select value={userSettings.gasPrice} onValueChange={(value) => handleChange("gasPrice", value)}>
                        <SelectTrigger id="gas-price">
                          <SelectValue placeholder="Select gas price strategy" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (Slower)</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High (Faster)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">AI Settings</h3>

                    <div className="space-y-2">
                      <Label htmlFor="ai-model">AI Model Version</Label>
                      <Select
                        value={userSettings.aiModelVersion}
                        onValueChange={(value) => handleChange("aiModelVersion", value)}
                      >
                        <SelectTrigger id="ai-model">
                          <SelectValue placeholder="Select AI model" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="gpt-3.5">Standard (GPT-3.5)</SelectItem>
                          <SelectItem value="gpt-4">Advanced (GPT-4)</SelectItem>
                          <SelectItem value="custom">Custom (Self-hosted)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end">
                  <Button onClick={() => handleSave("preferences")} disabled={isLoading}>
                    {isLoading ? (
                      <>Saving...</>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" /> Save Changes
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  )
}

