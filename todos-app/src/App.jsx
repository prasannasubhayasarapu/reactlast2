import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

export default function App() {
  return (
    <div className="p-10 space-y-4">
      <Label htmlFor="name">Name</Label>
      <Button variant="outline">Test</Button>
    </div>
  )
}