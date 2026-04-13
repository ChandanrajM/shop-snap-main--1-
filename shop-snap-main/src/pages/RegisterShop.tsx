import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Store, CheckCircle2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";
import { shopService } from "@/services/shopService";

const categoryOptions = ["Bakery", "Electronics", "Grocery", "Fashion", "Books", "Food & Restaurant", "Services", "Pharmacy", "Hardware", "Stationery", "Other"];

const RegisterShop = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    owner_name: "",
    category: "",
    phone: "",
    gst_number: "",
    address: "",
    description: "",
  });

  const update = (field: string, value: string) => setForm({ ...form, [field]: value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { toast.error("Please sign in first"); navigate("/auth"); return; }
    if (!form.name || !form.owner_name || !form.category || !form.phone || !form.address) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await shopService.createShop({
        owner_id: user.id,
        name: form.name,
        owner_name: form.owner_name,
        category: form.category,
        phone: form.phone,
        gst_number: form.gst_number || null,
        address: form.address,
        description: form.description || null,
      });
      setSubmitted(true);
      toast.success("Shop submitted for review!");
    } catch (error: any) {
      toast.error(error.message || "Failed to submit shop");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Shop Submitted!</h2>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto">
            Your shop is under review. We'll notify you once it's approved and your QR code is generated.
          </p>
          <Link to="/">
            <Button variant="outline" className="mt-2">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <Store className="w-12 h-12 text-primary mx-auto" />
          <h2 className="text-xl font-bold text-foreground">Sign in to Register</h2>
          <p className="text-muted-foreground text-sm">You need an account to register your shop</p>
          <Link to="/auth">
            <Button className="bg-primary text-primary-foreground">Sign In / Sign Up</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
          <Link to="/" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowLeft className="w-4 h-4 text-foreground" />
          </Link>
          <h1 className="text-lg font-bold text-foreground">Register Your Shop</h1>
        </div>
      </header>

      <main className="container max-w-lg mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-primary/5 border border-primary/10">
          <Store className="w-8 h-8 text-primary shrink-0" />
          <div>
            <p className="font-semibold text-foreground text-sm">Go digital in seconds</p>
            <p className="text-xs text-muted-foreground">Fill in your details and get a QR code for your shop</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="name">Shop Name *</Label>
            <Input id="name" placeholder="e.g. Fresh Bakes Cafe" value={form.name} onChange={(e) => update("name", e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="owner_name">Owner Name *</Label>
            <Input id="owner_name" placeholder="Your full name" value={form.owner_name} onChange={(e) => update("owner_name", e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label>Category *</Label>
            <Select value={form.category} onValueChange={(v) => update("category", v)}>
              <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>
                {categoryOptions.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input id="phone" placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="gst">GST Number</Label>
            <Input id="gst" placeholder="22AAAAA0000A1Z5 (optional)" value={form.gst_number} onChange={(e) => update("gst_number", e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="address">Shop Address *</Label>
            <Textarea id="address" placeholder="Full shop address with landmark" value={form.address} onChange={(e) => update("address", e.target.value)} rows={2} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="desc">Description</Label>
            <Textarea id="desc" placeholder="Tell customers about your shop (optional)" value={form.description} onChange={(e) => update("description", e.target.value)} rows={2} />
          </div>

          <Button type="submit" className="w-full bg-primary text-primary-foreground mt-2" disabled={loading}>
            {loading ? "Submitting..." : "Submit for Review"}
          </Button>
        </form>
      </main>
    </div>
  );
};

export default RegisterShop;
