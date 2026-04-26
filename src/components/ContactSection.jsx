import {
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Github,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const BehanceIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width="18"
    height="18"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M9.11 11.3c.28-.3.43-.7.43-1.21 0-.52-.15-.93-.45-1.24-.3-.31-.77-.47-1.4-.47H4.5v3.44h3.19c.6 0 1.07-.17 1.42-.52zM9.4 14c-.34-.35-.83-.53-1.49-.53H4.5v3.77h3.41c.65 0 1.15-.19 1.5-.55.35-.37.53-.84.53-1.41 0-.6-.18-1.07-.54-1.28zM15.92 11.3c-.35-.32-.81-.48-1.38-.48-.59 0-1.07.17-1.42.5-.36.33-.57.79-.63 1.37h3.99c-.06-.59-.22-1.07-.56-1.39zM20 2H4C2.9 2 2 2.9 2 4v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5.53 5.3h4.06v1.06h-4.06V7.3zm-2.2 8.55c-.2.44-.48.81-.84 1.11-.36.3-.79.52-1.28.66-.49.14-1.02.21-1.59.21H2.5V6.5H8.6c.69 0 1.29.09 1.8.27.51.18.93.43 1.27.74.33.31.58.68.74 1.1.16.42.24.88.24 1.36 0 .64-.14 1.18-.43 1.62-.29.44-.71.8-1.28 1.07.74.21 1.3.6 1.68 1.15.38.55.57 1.22.57 2.01 0 .64-.1 1.2-.3 1.63zm7.23-2.47h-5.97c.05.73.28 1.27.69 1.63.41.36.91.54 1.51.54.46 0 .86-.12 1.19-.35.33-.23.55-.49.65-.78h1.84c-.29.9-.77 1.55-1.43 1.96-.66.41-1.47.61-2.3.61-.63 0-1.2-.1-1.71-.31-.51-.21-.95-.51-1.31-.9-.36-.38-.64-.84-.84-1.37-.2-.53-.3-1.12-.3-1.75 0-.62.1-1.19.31-1.72.21-.53.51-.99.9-1.38.39-.39.84-.69 1.37-.91.53-.22 1.11-.33 1.74-.33.66 0 1.25.13 1.76.39.51.26.94.61 1.28 1.05.34.44.59.95.74 1.52.15.57.2 1.16.18 1.78z" />
  </svg>
);

export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast({ title: "Name is required", variant: "destructive" });
      return false;
    }
    if (!formData.email.trim()) {
      toast({ title: "Email is required", variant: "destructive" });
      return false;
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast({ title: "Invalid email format", variant: "destructive" });
      return false;
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      toast({
        title: "Message must be at least 10 characters",
        variant: "destructive",
      });
      return false;
    }
    return true;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xwpbojaj", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast({
          title: "Message sent! 🎉",
          description: "I'll get back to you within 24 hours.",
          className: "bg-green-600 text-white border border-green-700 shadow-lg",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: "Oops! Something went wrong",
        description: "Please try again or email me directly at example@gmail.com",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ LinkedIn, Instagram, Behance url dihapus (set ke "#")
  const socialLinks = [
    { icon: Github,      label: "GitHub",    url: "https://github.com/VeelsaSelf" },
    { icon: Linkedin,    label: "LinkedIn",  url: "#" },
    { icon: Instagram,   label: "Instagram", url: "#" },
    { icon: BehanceIcon, label: "Behance",   url: "#" },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 bg-background">
      <div className="container mx-auto max-w-5xl">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 text-sm font-medium rounded-full bg-primary/10 text-primary mb-4">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            Get In Touch
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Have a project in mind, or just want to talk design and code?
            Feel free to reach out — I'd love to hear from you.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Left: Info */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* Contact Details */}
            <div className="rounded-2xl border border-border bg-card p-6 space-y-5 text-left">
              <h3 className="text-base font-semibold">Contact Details</h3>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                  <a href="mailto:example@gmail.com" className="text-sm font-medium hover:text-primary transition-colors">
                    example@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Phone</p>
                  <a href="tel:+6281234567890" className="text-sm font-medium hover:text-primary transition-colors">
                    +62 812 3456 789
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-0.5">Location</p>
                  <span className="text-sm font-medium">Malang, East Java, Indonesia</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl border border-border bg-card p-6 text-left">
              <h3 className="text-base font-semibold mb-4">Find Me On</h3>
              <div className="grid grid-cols-2 gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target={social.url === "#" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    onClick={(e) => social.url === "#" && e.preventDefault()}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border transition-all duration-200",
                      social.url === "#"
                        ? "opacity-40 cursor-not-allowed text-muted-foreground"
                        : "hover:border-primary/40 hover:bg-primary/5 text-muted-foreground hover:text-primary"
                    )}
                  >
                    <social.icon className="h-4 w-4 shrink-0" />
                    <span className="text-sm font-medium">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 sm:p-8 text-left">
            <h3 className="text-base font-semibold mb-6">Send Me a Message</h3>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-muted-foreground">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-sm font-medium text-muted-foreground">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="e.g. john@example.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={7}
                  placeholder="Hi, I'd love to collaborate on a project with you..."
                  className="w-full px-4 py-2.5 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all resize-none text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-primary to-purple-600 text-white font-medium hover:opacity-90 transition-all duration-300 shadow-lg shadow-primary/20 text-sm",
                  isSubmitting && "opacity-70 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};