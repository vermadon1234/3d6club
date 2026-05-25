import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Check } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitted(true);
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-background">
      <Navbar />

      {/* 1. Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="6 Club Lounge" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center pt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.p variants={fadeUp} className="text-primary tracking-[0.3em] uppercase text-sm mb-6">
              Private Digital Members' Club
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight mb-8">
              Welcome to <span className="font-serif italic text-primary">6 Club</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              An exclusive members-only club for modern lifestyle, connection, and experiences.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground rounded-none px-10 py-6 tracking-widest uppercase text-xs hover:bg-white transition-colors"
                onClick={() => scrollToSection('apply')}
              >
                Apply for Membership
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="rounded-none px-10 py-6 tracking-widest uppercase text-xs border-white/20 hover:bg-white/5 transition-colors"
                onClick={() => scrollToSection('about')}
              >
                Explore the Club
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. About */}
      <section id="about" className="py-32 md:py-48 relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div className="max-w-xl">
              <motion.h2 variants={fadeUp} className="text-xs text-primary tracking-[0.3em] uppercase mb-6">The Concept</motion.h2>
              <motion.h3 variants={fadeUp} className="text-3xl md:text-5xl font-light tracking-tight mb-8 leading-tight">
                A refined environment for modern professionals.
              </motion.h3>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg font-light leading-relaxed mb-8">
                6 Club is a premium lifestyle and digital community platform where like-minded individuals connect, explore ideas, and engage in a refined environment. We curate the atmosphere so you can curate your network.
              </motion.p>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg font-light leading-relaxed">
                Quiet, intentional, and strictly invitation-adjacent. Being here means something.
              </motion.p>
            </div>
            <motion.div variants={fadeUp} className="relative aspect-[4/5] w-full max-w-md mx-auto lg:ml-auto">
              <img src="/atmosphere-1.png" alt="Atmosphere" className="w-full h-full object-cover filter grayscale-[20%] contrast-125" />
              <div className="absolute inset-0 border border-white/10 m-4"></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Membership Benefits */}
      <section id="benefits" className="py-32 bg-secondary/30 border-y border-white/5 relative">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <motion.h2 variants={fadeUp} className="text-xs text-primary tracking-[0.3em] uppercase mb-6">The Privilege</motion.h2>
            <motion.h3 variants={fadeUp} className="text-3xl md:text-5xl font-light tracking-tight">Membership Benefits</motion.h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Exclusive Content", desc: "Access editorial pieces, interviews, and insights reserved solely for our community." },
              { title: "Private Community", desc: "A curated digital environment to connect with driven, like-minded professionals." },
              { title: "Curated Experiences", desc: "Thoughtfully designed digital and real-world gatherings that elevate the everyday." },
              { title: "Priority Access", desc: "First access to platform features, partner collaborations, and distinctive offerings." }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.1 } }
                }}
                className="p-8 border border-white/5 bg-background/50 hover:bg-white/[0.02] transition-colors group"
              >
                <div className="text-primary font-serif italic text-2xl mb-6 opacity-50 group-hover:opacity-100 transition-opacity">0{i+1}</div>
                <h4 className="text-lg font-medium mb-4 tracking-wide">{benefit.title}</h4>
                <p className="text-muted-foreground font-light text-sm leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Club Experience */}
      <section id="experience" className="py-32 md:py-48">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <motion.div variants={fadeUp} className="order-2 lg:order-1 relative aspect-[3/4] w-full max-w-md mx-auto lg:mr-auto">
              <img src="/atmosphere-2.png" alt="Curated Detail" className="w-full h-full object-cover filter contrast-125" />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
            </motion.div>
            <div className="order-1 lg:order-2 max-w-xl lg:pl-12">
              <motion.h2 variants={fadeUp} className="text-xs text-primary tracking-[0.3em] uppercase mb-6">The Platform</motion.h2>
              <motion.h3 variants={fadeUp} className="text-3xl md:text-5xl font-light tracking-tight mb-12 leading-tight">
                A seamless digital extension of a private club.
              </motion.h3>
              
              <div className="space-y-8">
                {[
                  { title: "Modern Digital Experience", desc: "An intuitive interface designed to respect your time and attention." },
                  { title: "Meaningful Interaction", desc: "Engage in discourse that matters, stripped of the noise of public platforms." },
                  { title: "Premium Access Environment", desc: "A secure, closed-door platform where your presence is valued and protected." }
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="border-l border-primary/30 pl-6 py-2">
                    <h4 className="text-lg font-medium mb-2 tracking-wide">{item.title}</h4>
                    <p className="text-muted-foreground font-light text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Lifestyle & Insights */}
      <section id="insights" className="py-32 bg-secondary/20">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
          >
            <div>
              <motion.h2 variants={fadeUp} className="text-xs text-primary tracking-[0.3em] uppercase mb-6">Editorial</motion.h2>
              <motion.h3 variants={fadeUp} className="text-3xl md:text-4xl font-light tracking-tight">Lifestyle & Insights</motion.h3>
            </div>
            <motion.div variants={fadeUp}>
              <Button variant="link" className="text-primary hover:text-white p-0 h-auto tracking-widest uppercase text-xs">
                View All Journal Entries
              </Button>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "What is a modern digital club?", category: "Culture", img: "/atmosphere-1.png" },
              { title: "Benefits of exclusive membership platforms", category: "Community", img: "/hero-bg.png" },
              { title: "How 6 Club creates a premium experience", category: "Inside 6 Club", img: "/atmosphere-2.png" }
            ].map((post, i) => (
              <motion.article 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.2 } }
                }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10 duration-500"></div>
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
                <div className="text-xs text-primary tracking-widest uppercase mb-3">{post.category}</div>
                <h4 className="text-xl font-light leading-snug group-hover:text-primary transition-colors">{post.title}</h4>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-32 border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16"
          >
            {[
              { quote: "The atmosphere is unmatched. It's rare to find a digital space that feels as curated and intentional as a physical private members' lounge.", author: "James T.", role: "Creative Director, London" },
              { quote: "6 Club provides exactly what was missing in my digital life: a quiet, refined space for genuine connection without the noise of public networks.", author: "Elena R.", role: "Architect, Dubai" },
              { quote: "An elegantly executed concept. The community here shares a common appreciation for elevated experiences and discreet networking.", author: "Marcus V.", role: "Founder, New York" }
            ].map((test, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col justify-between">
                <div className="mb-8">
                  <div className="text-primary text-4xl font-serif italic mb-4">"</div>
                  <p className="text-muted-foreground font-light leading-relaxed text-lg">{test.quote}</p>
                </div>
                <div>
                  <div className="text-foreground tracking-wide">{test.author}</div>
                  <div className="text-xs text-muted-foreground/60 uppercase tracking-widest mt-1">{test.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 7. Contact / Apply */}
      <section id="apply" className="py-32 md:py-48 relative overflow-hidden">
        <div className="absolute inset-0 bg-secondary/10"></div>
        <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-4xl">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeUp} className="text-xs text-primary tracking-[0.3em] uppercase mb-6">Membership</motion.h2>
            <motion.h3 variants={fadeUp} className="text-3xl md:text-5xl font-light tracking-tight mb-6">Request an Invitation</motion.h3>
            <motion.p variants={fadeUp} className="text-muted-foreground font-light max-w-xl mx-auto">
              Membership to 6 Club is highly curated. Submit your details below, and our membership committee will review your application.
            </motion.p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="bg-background/80 backdrop-blur-sm border border-white/5 p-8 md:p-12 max-w-2xl mx-auto"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-2xl font-light mb-4">Application Received</h4>
                <p className="text-muted-foreground font-light max-w-md">
                  Thank you for your interest in 6 Club. Our membership committee will review your details and contact you privately regarding the next steps.
                </p>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground/80">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your full name" {...field} className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground/80">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your professional email" {...field} className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs tracking-widest uppercase text-muted-foreground/80">Why 6 Club?</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Briefly tell us about your background and interest in joining..." 
                            className="bg-transparent border-white/10 rounded-none focus-visible:ring-primary min-h-[120px] resize-none"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary text-primary-foreground rounded-none h-14 tracking-widest uppercase text-xs hover:bg-white transition-colors mt-8">
                    Request Membership
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
