/**
 * ==============================================================================
 * RM TECHVERSE - Centralized Website & API Configuration
 * ==============================================================================
 * 
 * IMPORTANT INSTRUCTIONS:
 * 1. Contact Info:
 *    - To activate Phone or WhatsApp, insert a valid formatted number (e.g. "+91 9876543210").
 *    - Keep empty ("") while unprovided. The website automatically hides empty contact options.
 * 
 * 2. Social Media URLs:
 *    - To activate any social platform, replace the empty string with your profile URL.
 *    - Any platform set to "" is automatically hidden from the navigation, footer, and contact sections.
 * 
 * 3. EmailJS Credentials:
 *    - Create your free account at https://www.emailjs.com/
 *    - Replace the placeholder strings below with your real Public Key, Service ID, and Template ID.
 *    - Refer to README.md for full step-by-step setup instructions.
 * ==============================================================================
 */

const RM_CONFIG = {
  // Brand & Company Information
  company: {
    name: "RM TECHVERSE",
    shortName: "RM TECHVERSE",
    tagline: "Code • Create • Innovate",
    brandStatement: "Turning Ideas into Digital Reality.",
    footerStatement: "RM TECHVERSE – Building a Tech-Driven World.",
    description: "RM TECHVERSE is a technology-driven startup providing innovative and reliable digital solutions to individuals, startups, and businesses worldwide. Our services include website development, custom software development, software maintenance, cybersecurity, AI development, cloud technologies, and technical support.",
    foundedYear: 2026,
    status: "Active Startup"
  },

  // Leadership Team
  leadership: [
    {
      id: "madhav-mishra",
      name: "Madhav Mishra",
      role: "Co-Founder",
      bio: "Spearheading strategic execution, technology innovation, and business operations to deliver transformative digital solutions across global industries.",
      avatar: "assets/images/leader-madhav.jpg",
      initials: "MM",
      social: {
        linkedin: "",
        github: "",
        twitter: ""
      }
    },
    {
      id: "rishav-pathak",
      name: "Rishav Pathak",
      role: "Founder",
      bio: "Driving the foundational vision, technical architecture, and creative engineering culture at RM TECHVERSE to turn disruptive concepts into market reality.",
      avatar: "assets/images/leader-rishav.jpeg",
      initials: "RP",
      social: {
        linkedin: "",
        github: "",
        twitter: ""
      }
    }
  ],

  // Contact Channels (Phone & WhatsApp are hidden when empty)
  contact: {
    email: "rmtechverse@gmail.com",
    phone: "", // Keep empty until official phone number is acquired (e.g. "+91 98765 43210")
    whatsapp: "", // Keep empty until official WhatsApp number is acquired (e.g. "+919876543210")
    officeLocation: "Global Digital Operations Hub",
    workingHours: "Monday – Saturday: 9:00 AM – 7:00 PM (IST)"
  },

  // Social Media Profiles (Hidden from UI when empty)
  social: {
    instagram: "",
    linkedin: "",
    facebook: "",
    youtube: "",
    github: ""
  },

  // EmailJS Integration Settings
  // Update these three values after setting up your EmailJS service and template
  emailjs: {
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",       // e.g. "user_xxxxxxxxxxxxxxxxx"
    serviceId: "YOUR_EMAILJS_SERVICE_ID",       // e.g. "service_rmtechverse"
    templateId: "YOUR_EMAILJS_TEMPLATE_ID"      // e.g. "template_enquiry_form"
  },

  // Official Service Catalog with exact slugs for query parameters (contact.html?service=...)
  services: [
    {
      id: "website-development",
      slug: "website-development",
      title: "Website Development",
      shortDesc: "Ultra-responsive, lightning-fast modern websites and web applications built with cutting-edge architectures.",
      category: "Frontend & Fullstack",
      icon: "code",
      badge: "Core Service"
    },
    {
      id: "custom-software",
      slug: "custom-software",
      title: "Custom Software Development",
      shortDesc: "Tailored enterprise software, business process automation tools, and scalable SaaS platforms designed to your exact workflows.",
      category: "Software Engineering",
      icon: "cpu",
      badge: "Enterprise Grade"
    },
    {
      id: "software-maintenance",
      slug: "software-maintenance",
      title: "Software Servicing & Maintenance",
      shortDesc: "Proactive bug patching, performance optimization, system health monitoring, and technology upgrades to safeguard software longevity.",
      category: "Operations & DevOps",
      icon: "wrench",
      badge: "Reliability"
    },
    {
      id: "cybersecurity",
      slug: "cybersecurity",
      title: "Cybersecurity Solutions",
      shortDesc: "Vulnerability audits, secure code reviews, data protection protocols, and modern security posture hardening.",
      category: "Security & Auditing",
      icon: "shield-check",
      badge: "High Security"
    },
    {
      id: "ai-development",
      slug: "ai-development",
      title: "AI & Machine Learning Development",
      shortDesc: "Intelligent automation, predictive models, custom LLM integrations, conversational agents, and data-driven intelligence.",
      category: "Next-Gen AI",
      icon: "sparkles",
      badge: "Futuristic"
    },
    {
      id: "cloud-technologies",
      slug: "cloud-technologies",
      title: "Cloud Technologies",
      shortDesc: "Cloud architecture migration, serverless deployments, hybrid cloud solutions, and optimized scalable infrastructure.",
      category: "Cloud & Infrastructure",
      icon: "cloud",
      badge: "Scalable"
    },
    {
      id: "technical-support",
      slug: "technical-support",
      title: "Technical Support",
      shortDesc: "Dedicated IT troubleshooting, system diagnostics, software configuration, and responsive technical helpdesk services.",
      category: "Support & SLA",
      icon: "headphones",
      badge: "24/7 Priority"
    },
    {
      id: "tech-education",
      slug: "tech-education",
      title: "Coding & Technology Education",
      shortDesc: "Hands-on software development training, engineering mentorship, modern programming workshops, and tech skill-building.",
      category: "Education & Upskilling",
      icon: "academic-cap",
      badge: "Community & Skills"
    }
  ]
};

// Freeze config in browser context to prevent unintended runtime mutations
if (typeof Object.freeze === "function") {
  Object.freeze(RM_CONFIG.company);
  Object.freeze(RM_CONFIG.services);
}

// Helper utility to test if EmailJS is configured with valid user credentials
function isEmailJSConfigured() {
  const { publicKey, serviceId, templateId } = RM_CONFIG.emailjs;
  return (
    Boolean(publicKey) &&
    publicKey !== "YOUR_EMAILJS_PUBLIC_KEY" &&
    !publicKey.includes("YOUR_") &&
    Boolean(serviceId) &&
    serviceId !== "YOUR_EMAILJS_SERVICE_ID" &&
    !serviceId.includes("YOUR_") &&
    Boolean(templateId) &&
    templateId !== "YOUR_EMAILJS_TEMPLATE_ID" &&
    !templateId.includes("YOUR_")
  );
}

// Make RM_CONFIG available globally in browser window
if (typeof window !== "undefined") {
  window.RM_CONFIG = RM_CONFIG;
  window.isEmailJSConfigured = isEmailJSConfigured;
}
