import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Leaf, Sparkles, Droplets, Sun } from "lucide-react";

export default function Home() {
  const services = [
    {
      title: "Naturopathic Care",
      description: "Experience the holistic approach to wellness with our naturopathic services, where personalized care and natural remedies combine to promote your overall health and well-being.",
      icon: Leaf,
    },
    {
      title: "Hair Care",
      description: "Elevate your style with our comprehensive range of hair services, where our talented hairstylist caters to your every haircare need, from cuts and colors to treatments and styling.",
      icon: Sparkles,
    },
    {
      title: "Massage Therapy",
      description: "Experience pure bliss and rejuvenation with our selection of massages, tailored to provide you with ultimate relaxation and well-being.",
      icon: Droplets,
    },
    {
      title: "Skin Care",
      description: "Reveal your skin's true potential with our skin care services, designed to nurture and refresh your complexion and leave you feeling refreshed and rejuvenated.",
      icon: Sun,
    },
    {
      title: "Laser Hair Removal",
      description: "Unveil the beauty and confidence of silky-smooth skin with our laser hair removal services, offering a lasting solution to unwanted hair growth.",
      icon: Sparkles,
    },
    {
      title: "Eyebrows & Eyelashes",
      description: "Enhance your natural allure with our eyebrow and eyelash services, dedicated to shaping and enhancing your eyes.",
      icon: Sparkles,
    },
    {
      title: "Nail Care",
      description: "Revitalize your nails with our manicure services, promising a touch of elegance and perfection.",
      icon: Sparkles,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center mix-blend-difference text-foreground">
        <div className="font-serif text-2xl tracking-tight">Wellness Shop</div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest">
          <Link href="#about" className="hover:text-primary transition-colors">About</Link>
          <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
          <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-end pb-24 md:pb-32 px-6 md:px-12 pt-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Serene wellness spa interior" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px]"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] mb-6 text-foreground">
              A sanctuary for your <span className="italic text-primary">well-being.</span>
            </h1>
            <p className="text-lg md:text-xl max-w-xl text-foreground/80 mb-10 leading-relaxed font-light">
              Step into a space where self-care is a lifestyle, not an afterthought. Unhurried, organic, and deeply restorative.
            </p>
            <button className="group inline-flex items-center gap-3 border-b border-foreground pb-2 text-sm uppercase tracking-widest hover:text-primary hover:border-primary transition-colors duration-300">
              Book a session
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section id="about" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={itemVariants}
              className="font-serif text-4xl md:text-5xl"
            >
              Take a breath. <br /> You are here.
            </motion.h2>
            <motion.p 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={itemVariants}
              className="text-foreground/70 text-lg leading-relaxed max-w-md font-light"
            >
              We believe in the healing power of touch, nature, and stillness. Our practitioners offer a holistic approach to beauty and wellness, bringing your mind and body into perfect alignment.
            </motion.p>
          </div>
          <div className="flex-1 relative aspect-[3/4] w-full md:max-w-md ml-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-full h-full overflow-hidden rounded-2xl"
            >
              <img 
                src="/massage.png" 
                alt="Massage therapy" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 md:px-12 bg-card rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 md:mb-32 max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl mb-6">Our Services</h2>
            <p className="text-foreground/70 text-lg font-light">Curated experiences designed to nurture, restore, and elevate.</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
          >
            {services.map((service, index) => (
              <motion.div 
                key={service.title}
                variants={itemVariants}
                className="group p-8 rounded-3xl bg-background hover:bg-white transition-colors duration-500 shadow-sm hover:shadow-md"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl mb-4">{service.title}</h3>
                <p className="text-foreground/70 font-light leading-relaxed mb-8 text-sm">
                  {service.description}
                </p>
                <button className="text-xs uppercase tracking-widest text-primary font-medium hover:text-foreground transition-colors flex items-center gap-2">
                  Explore <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery/Atmosphere Section */}
      <section className="py-12 md:py-24 px-6 md:px-12 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 md:gap-12 h-[60vh] md:h-[80vh]">
          <div className="flex-1 rounded-3xl overflow-hidden relative group">
             <img 
               src="/skincare.png" 
               alt="Botanical skincare" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
             />
             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
          </div>
          <div className="flex-1 rounded-3xl overflow-hidden relative group hidden md:block">
             <img 
               src="/interior.png" 
               alt="Spa interior details" 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
             />
             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-700"></div>
          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <section id="contact" className="py-32 px-6 md:px-12 bg-primary text-primary-foreground text-center rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-7xl mb-8">Ready to reset?</h2>
            <p className="text-primary-foreground/80 text-lg md:text-xl font-light mb-12 max-w-xl mx-auto">
              Book your appointment today and begin your journey to deep relaxation and holistic wellness.
            </p>
            <button className="bg-background text-primary px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:scale-105 transition-all duration-300 font-medium shadow-xl">
              Schedule Visit
            </button>
          </motion.div>
        </div>
      </section>
      
      <footer className="bg-primary pt-12 pb-8 text-primary-foreground/60 px-6 md:px-12 text-center text-sm font-light">
        <p>&copy; {new Date().getFullYear()} Wellness Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}