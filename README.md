# RM TECHVERSE – Official Web Architecture

> **Code • Create • Innovate**  
> *Turning Ideas into Digital Reality.*  
> **RM TECHVERSE – Building a Tech-Driven World.**

---

## 1. Project Overview

**RM TECHVERSE** is a high-performance, futuristic, fully responsive multi-page website built with semantic **HTML5**, modern **CSS3** (utilizing custom glassmorphism, responsive CSS grid, and cyber glow animations), and modular **Vanilla JavaScript**. It incorporates live enquiry processing powered by the official **EmailJS** browser SDK.

### Official Brand Palette
- **Deep Black**: `#030712` (Primary application canvas)
- **Navy Blue**: `#07152B` (Card surfaces, navigation, modals)
- **Electric Blue**: `#087BFF` (Primary tech accent, glowing borders, active indicators)
- **Golden Yellow**: `#FFD000` (Premium highlights, secondary buttons, status badges)
- **White**: `#FFFFFF` (Headings, primary typography)
- **Light Gray**: `#C5CEDB` (Body copy and secondary labels)

---

## 2. Directory Structure

```
RM-TECHVERSE/
│
├── index.html              # Home Page (Hero, Vision, Capabilities, Why Us, Leaders, CTA)
├── about.html              # About Us (Story, Mission, Vision, Core Values, Executive Team)
├── services.html           # Services (8 Comprehensive Services with Feature & Benefit Breakdowns)
├── contact.html            # Contact & Project Enquiry (Validation, Anti-Spam & EmailJS Integration)
├── faq.html                # FAQ Accordion (Live Search Filter & Categorized Knowledge Base)
│
├── css/
│   ├── style.css           # Core Design System, Variables, Layouts & Components
│   ├── animations.css      # Futuristic Glowing Borders, Shimmer, Particle Canvas & Keyframes
│   └── responsive.css      # Fluid Breakpoints (Desktop, Laptop, Tablet, Mobile)
│
├── js/
│   ├── config.js           # Centralized Configuration (EmailJS, Contact Channels, Social Media)
│   ├── main.js             # Sticky Nav, Mobile Drawer, Cyber Particle Canvas, Scroll Reveal
│   ├── services.js         # Deep-linking & Preselection Routing
│   └── contact.js          # Form Validation, Honeypot, Throttling & EmailJS Dispatch
│
├── assets/
│   ├── logo/
│   │   ├── logo.svg        # Official RM TECHVERSE Horizontal Brand Logo
│   │   └── logo-mark.svg   # Hexagonal Monogram Icon
│   └── images/
│       ├── hero-tech.svg   # Holographic Cloud & Tech Ecosystem Graphic
│       ├── about-tech.svg  # Ideation-to-Reality Architecture Graphic
│       ├── leader-madhav.jpg # Avatar for Madhav Mishra (Co-Founder)
│       └── leader-rishav.jpeg # Avatar for Rishav Pathak (Founder)
│
├── favicon.svg             # Modern Vector Favicon
├── favicon.ico             # Standard 16x16 Binary Favicon for Legacy Browsers
├── robots.txt              # Search Engine Crawler Directives
├── sitemap.xml             # XML Sitemap Template
└── README.md               # Master Documentation & Setup Manual
```

---

## 3. EmailJS Integration Guide

The project utilizes the official EmailJS Browser SDK (`@emailjs/browser`) for direct browser-to-inbox enquiry delivery without requiring a custom backend.

### Step 1: Create an EmailJS Account
1. Visit [EmailJS.com](https://www.emailjs.com/) and register for a free account.

### Step 2: Add an Email Service
1. In your EmailJS Dashboard, navigate to **Email Services** > **Add New Service**.
2. Select **Gmail** (or your preferred SMTP provider).
3. Connect your official startup email address: `rmtechverse@gmail.com`.
4. Copy your **Service ID** (e.g., `service_rmtechverse`).

### Step 3: Create an Email Template
1. Navigate to **Email Templates** > **Create New Template**.
2. In the template editor, define the following variables:
   - **Subject Line**: `New Project Enquiry from {{customer_name}} - {{requested_service}}`
   - **Body**:
     ```html
     <h3>New Enquiry Submitted on RM TECHVERSE</h3>
     <p><strong>Name:</strong> {{customer_name}}</p>
     <p><strong>Email:</strong> {{customer_email}}</p>
     <p><strong>Phone:</strong> {{customer_phone}}</p>
     <p><strong>Company:</strong> {{company_name}}</p>
     <p><strong>Service Requested:</strong> {{requested_service}}</p>
     <p><strong>Estimated Budget:</strong> {{project_budget}}</p>
     <p><strong>Preferred Contact Method:</strong> {{preferred_contact_method}}</p>
     <p><strong>Submission Time:</strong> {{submission_time}}</p>
     <hr/>
     <h4>Project Description:</h4>
     <p>{{project_description}}</p>
     ```
3. Set the **To Email** field to: `rmtechverse@gmail.com`
4. Set the **Reply-To** field to: `{{customer_email}}`
5. Save the template and copy your **Template ID** (e.g., `template_enquiry`).

### Step 4: Obtain Your Public Key
1. Go to **Account** > **API Keys** in the EmailJS dashboard.
2. Copy your **Public Key** (e.g., `user_xxxxxxxxxxxxxxxxxxxx`).

### Step 5: Update `js/config.js`
Open `js/config.js` and replace the placeholder credentials:

```javascript
emailjs: {
  publicKey: "YOUR_REAL_EMAILJS_PUBLIC_KEY",
  serviceId: "YOUR_REAL_EMAILJS_SERVICE_ID",
  templateId: "YOUR_REAL_EMAILJS_TEMPLATE_ID"
}
```

> **Note on Developer Mode:**  
> When the credentials are left as placeholders, the enquiry form operates in a safe preview mode: it executes complete client-side validation, anti-spam verification, and logs the payload to the browser developer console without failing or giving false delivery confirmations.

---

## 4. Contact Channels & Social Media Configuration

All contact details and social media links are centralized inside `js/config.js`.

### Activating Phone & WhatsApp
By default, phone and WhatsApp channels are disabled and automatically hidden across the entire website until valid numbers are provided.
To enable them, open `js/config.js` and set your verified numbers:

```javascript
contact: {
  email: "rmtechverse@gmail.com",
  phone: "+91 98765 43210",       // Enter your official phone number
  whatsapp: "+919876543210",      // Enter your official WhatsApp number (with country code)
  officeLocation: "Global Digital Operations Hub",
  workingHours: "Monday – Saturday: 9:00 AM – 7:00 PM (IST)"
}
```

### Activating Social Media Profiles
To add official social links, replace the empty strings in `js/config.js` with your profile URLs:

```javascript
social: {
  instagram: "https://instagram.com/rmtechverse",
  linkedin: "https://linkedin.com/company/rmtechverse",
  facebook: "https://facebook.com/rmtechverse",
  youtube: "https://youtube.com/@rmtechverse",
  github: "https://github.com/rmtechverse"
}
```
*Any profile left as an empty string (`""`) is automatically hidden from the website so no dead links or unconfigured placeholders ever appear.*

---

## 5. Replacing Brand Logos and Photographs

### Brand Logo
- **Main Horizontal Logo**: Replace `assets/logo/logo.svg` with your custom SVG or PNG logo.
- **Monogram Icon**: Replace `assets/logo/logo-mark.svg` with your square/round icon.

### Leadership Photographs
When professional portraits for **Madhav Mishra** and **Rishav Pathak** are ready:
1. Save the photos as JPG, PNG, or WebP inside `assets/images/`:
   - `assets/images/madhav-mishra.jpg`
   - `assets/images/rishav-pathak.jpg`
2. Open `index.html` and `about.html`, locate the `<img class="leader-avatar-img">` tags, and update their `src` attributes to your new image paths.

---

## 6. Local Setup Instructions

### Option A: VS Code Live Server (Recommended)
1. Open the project folder (`RM-TECHVERSE` or `B:\RM`) in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey) from the VS Code Extensions tab (`Ctrl+Shift+X`).
3. Right-click on `index.html` and click **"Open with Live Server"** (or click **Go Live** on the bottom status bar).
4. Your default browser will launch at `http://127.0.0.1:5500/index.html`.

### Option B: Python Local Server
You can also launch a zero-dependency local server via your terminal:
```bash
# In the project root directory:
python -m http.server 8000
```
Then visit `http://localhost:8000` in any web browser.

---

## 7. Deployment Instructions

### Deploying to Netlify (Drag & Drop or Git)
1. Log in to [Netlify](https://www.netlify.com/).
2. Navigate to **Sites** > **Add new site**.
3. **Manual Deploy**: Simply drag and drop the entire `RM-TECHVERSE` folder into the Netlify dropzone.
4. **Git Deploy**: Push this repository to GitHub/GitLab, connect the repository, leave the build command empty, set the publish directory to `.`, and click **Deploy**.
5. Once your custom domain is purchased, link it under **Site Settings** > **Domain Management**.

### Deploying to GitHub Pages
1. Create a new GitHub repository (e.g., `rm-techverse`).
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial release of RM TECHVERSE website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/rm-techverse.git
   git push -u origin main
   ```
3. In GitHub, go to **Settings** > **Pages**.
4. Under **Source**, select `Deploy from a branch`, choose `main` / `root`, and click **Save**.
5. Your website will be live at `https://<your-username>.github.io/rm-techverse/`.

---

## 8. Final Verification Checklist

- [x] **No dead navigation links**: `index.html`, `about.html`, `services.html`, `faq.html`, and `contact.html` are interconnected seamlessly.
- [x] **Services Preselection**: Clicking "Enquire for this Service" on any of the 8 services on `services.html` redirects to `contact.html` and automatically selects that service in the dropdown.
- [x] **Centralized Configuration**: `js/config.js` cleanly controls contact methods, social profiles, and EmailJS credentials.
- [x] **Conditional Display**: Phone, WhatsApp, and social media channels remain hidden until explicitly configured.
- [x] **EmailJS Integration**: Live browser-side integration with validation, honeypot protection, submission throttling, and clear feedback messages.
- [x] **Responsive Layouts**: Tested across mobile (320px), tablet (768px), laptop (1024px), and desktop (1440px+) with zero horizontal scrolling.
- [x] **Interactive Cyber Visuals**: HTML5 Canvas particle network, glassmorphic cards, smooth FAQ accordion, and scroll reveal animations.
- [x] **SEO & Accessibility**: Complete Open Graph meta tags, semantic HTML5, SVG favicon, `robots.txt`, and `sitemap.xml`.

---

**RM TECHVERSE** – *Turning Ideas into Digital Reality.*
