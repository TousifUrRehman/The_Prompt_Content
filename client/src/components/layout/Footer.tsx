import { Mail, Phone, MapPin, Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Footer() {
  return (
    <footer className="bg-white pt-32 pb-16" id="contact">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 mb-32">
          <div>
            <h2 className="text-5xl md:text-7xl font-heading font-extrabold text-slate-900 mb-10 tracking-tighter">
              Let's <span className="text-gradient">Connect.</span>
            </h2>
            <p className="text-2xl text-slate-500 mb-12 font-medium leading-relaxed max-w-xl">
              Let's build something meaningful together. We're here to transform your educational ideas into impactful materials.
            </p>

            <div className="space-y-10">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Phone</p>
                  <p className="text-xl font-bold text-slate-900">+92 3184961691</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">Email</p>
                  <p className="text-xl font-bold text-slate-900">info@thepromptcontent.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-1">LinkedIn</p>
                  <a href="https://www.linkedin.com/company/prompt-content/" target="_blank" className="text-xl font-bold text-slate-900 hover:text-primary transition-colors flex items-center gap-2">
                    Prompt Content <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="p-12 rounded-[3.5rem] bg-slate-50 border border-slate-100 shadow-2xl shadow-slate-200/50">
            <form className="space-y-8">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-2">Full Name</label>
                <Input placeholder="Your Name" className="rounded-2xl h-16 border-slate-200 bg-white px-6 font-medium focus:ring-primary focus:border-primary transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-2">Email Address</label>
                <Input type="email" placeholder="email@example.com" className="rounded-2xl h-16 border-slate-200 bg-white px-6 font-medium focus:ring-primary focus:border-primary transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 ml-2">Your Message</label>
                <Textarea placeholder="How can we help?" className="rounded-2xl min-h-[160px] border-slate-200 bg-white px-6 py-4 font-medium focus:ring-primary focus:border-primary transition-all" />
              </div>
              <Button className="w-full h-16 rounded-2xl text-lg font-bold bg-primary hover:bg-blue-600 shadow-xl shadow-primary/20 transition-all hover:scale-[1.02]">
                Send Message
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="/images/logo.png" alt="Logo" className="h-8 w-8 grayscale opacity-50" />
            <p className="text-sm font-bold text-slate-400">© {new Date().getFullYear()} PROMPT CONTENT. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex gap-10">
            <a href="#" className="text-sm font-bold text-slate-400 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm font-bold text-slate-400 hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
