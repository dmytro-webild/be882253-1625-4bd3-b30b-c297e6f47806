"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Clock, DollarSign, Heart, ShieldCheck, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeLargeTitles"
        background="aurora"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        { name: "Home", id: "hero" },
        { name: "About", id: "about" },
        { name: "Drivers", id: "drivers" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Freedom Recruiting"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{ variant: "plain" }}
      title="Maximize Your CDL Earning Potential"
      description="Earn more on every mile with top-paying CDL jobs matched to your experience in 24–48 hours."
      buttons={[
        { text: "Apply Now", href: "#contact" },
        { text: "Explore Top CDL Jobs", href: "#features" },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/american-elections-vote-right_23-2151841444.jpg"
      imageAlt="Modern semi-truck on a highway"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={true}
      title="Freedom Recruiting Corp"
      metrics={[
        { icon: ShieldCheck, label: "Integrity", value: "100%" },
        { icon: Clock, label: "Fast Placement", value: "12–24 Hours" },
        { icon: Users, label: "Trusted Partners", value: "50+" },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Your Fast-Track to High-Paying CDL Roles"
      description="We specialize in connecting talented drivers with the most reliable trucking companies in the industry."
      accordionItems={[
        { id: "f1", title: "Fast Placement", content: "Get placed in your next role within 12–24 hours." },
        { id: "f2", title: "Trusted Network", content: "We only work with carriers we've vetted for safety and pay." },
        { id: "f3", title: "Reliable Fleet Equipment", content: "We prioritize roles with modern, reliable, and safe fleets." },
        { id: "f4", title: "Requirements", content: "You must meet the following: • Clean MVR • 1 Year OTR experience • All current CDL certifications." },
      ]}
      buttons={[{ text: "Review Requirements", href: "#faq" }]
      }
      imageSrc="http://img.b2bpic.net/free-photo/speed-indication-womens-hands-steering-wheel-car-night_169016-51750.jpg"
      imageAlt="Fast placement conceptual graphic"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="drivers" data-section="drivers">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        { id: "p1", name: "Job Matching", price: "Custom", imageSrc: "http://img.b2bpic.net/free-photo/two-people-working-warehouse_329181-12820.jpg" },
        { id: "p2", name: "Salary Negotiation", price: "Expert", imageSrc: "http://img.b2bpic.net/free-photo/two-guys-talking-about-work-work-garage-near-truck-transfer-documents-with-goods_1157-46506.jpg" },
        { id: "p3", name: "Ongoing Support", price: "24/7", imageSrc: "http://img.b2bpic.net/free-photo/showroom-dealer-signing-forms-customers-after-finishing-deal-close-up_482257-110868.jpg" },
      ]}
      title="Services for Drivers"
      description="Our personalized approach ensures your goals are met every mile of the way."
    />
  </div>

  <div id="promise" data-section="promise">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", value: "100%", title: "Respect", description: "Always driver-first.", icon: Heart },
        { id: "m2", value: "100%", title: "Reliability", description: "Trusted partner carriers.", icon: Award },
        { id: "m3", value: "100%", title: "Top Pay", description: "Negotiated for you.", icon: DollarSign },
      ]}
      title="Our Promise"
      description="We don't just find you a job — we find you the right fit. You deserve respect."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="scale-rotate"
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        { id: "t1", name: "Sarah J.", role: "CDL Driver", testimonial: "Placed in under 24 hours, amazing pay!", imageSrc: "http://img.b2bpic.net/free-photo/portrait-professional-truck-driver-showing-thumbs-up-smiling_342744-296.jpg" },
        { id: "t2", name: "Mike C.", role: "CDL Driver", testimonial: "Finally found a company that respects me.", imageSrc: "http://img.b2bpic.net/free-photo/man-working-as-truck-driver_23-2151489873.jpg" },
        { id: "t3", name: "Emily R.", role: "CDL Driver", testimonial: "New equipment and a great dispatch team.", imageSrc: "http://img.b2bpic.net/free-photo/saleswoman-car-showroom-selling-cars_1303-25484.jpg" },
      ]}
      title="Hear from Drivers"
      description="Don't just take our word for it—join hundreds of happy drivers we've placed."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        { id: "q3", title: "Do I have to pay to use this service?", content: "No, our placement services are 100% free for CDL drivers" },
        { id: "q1", title: "How fast can I get a job?", content: "Typically 12 to 24 hours once vetted." },
        { id: "q4", title: "What requirements are needed for fast placement?", content: "You'll need a clean MVR, at least 1 year of recent OTR experience, and all current CDL certifications ready to provide." },
        { id: "q2", title: "What equipment do carriers have?", content: "We prioritize new, late-model fleets." },
      ]}
      sideTitle="Questions?"
      sideDescription="Get answers about our recruitment process."
      buttons={[{ text: "Start Application", href: "#contact" }]}
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{ variant: "gradient-bars" }}
      text="Start Driving with Freedom Today."
      buttons={[{ text: "Contact Our Recruiting Team", href: "#" }]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Freedom Recruiting"
      columns={[
        { title: "Company", items: [{ label: "About Us", href: "#about" }, { label: "Contact", href: "#contact" }] },
        { title: "Drivers", items: [{ label: "Find Jobs", href: "#features" }, { label: "Apply", href: "#contact" }] },
      ]}
      copyrightText="© 2024 Freedom Recruiting Corp. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}