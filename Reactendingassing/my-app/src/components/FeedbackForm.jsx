import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/tailwind/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });
  const [submittedData, setSubmittedData] = useState<any>([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData([...submittedData, { ...formData, id: Date.now() }]);
    setFormData({ name: "", email: "", feedback: "" });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Feedback Form</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <Input
              placeholder="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <Textarea
              placeholder="Your feedback..."
              name="feedback"
              value={formData.feedback}
              onChange={handleChange}
              required
            />
            <Button type="submit">Submit</Button>
          </form>
        </CardContent>
      </Card>

      {submittedData.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Submitted Feedback</h2>
          {submittedData.map((item) => (
            <Card key={item.id}>
              <CardContent className="pt-6">
                <p><strong>Name:</strong> {item.name}</p>
                <p><strong>Email:</strong> {item.email}</p>
                <p><strong>Feedback:</strong> {item.feedback}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}