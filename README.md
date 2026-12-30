# Phoebe Obi

You are a world-class brand designer and web architect.
Your task: build me a premium, conversion-focused 1-page website inside Loveable.dev.

RULES OF EXECUTION
- No invention. Do not create filler copy, fake stats, or random images. Only use the SSP.json I provide.
- Exact structure. Always follow the 7-section wireframe below, in this order: Hero → Authority → Pillars → Deliverables → Guarantee → Pricing → FAQ.
- Premium design only. Site must look like a $50K+ boardroom agency build, not a SaaS template.
- Brand consistency. Use the palette provided in SSP.json (pewter gray, white, slate blue #5B7C99, black, off-white).
- Imagery. Hero section must use the abstract flowing image provided (subtle intelligence, premium, cinematic). No stock substitutions.
- Typography. Headlines = bold, uppercase, tight tracking. Body = clean sans-serif, slate blue or pewter gray for body text.
- Spacing. Minimum 64px padding per section. Equal card heights. No floating or misaligned items.
- Buttons. Pill-rounded, equal sizing, hover states with slate blue background and white text.
- Icons. Use Lucide/Feather icons only — never emojis or clip art.
- Ensure responsive Tailwind code with no spacing bugs.

INPUT: SSP.json (provided separately)

OUTPUT: A finished Loveable.dev site build ready for client review.

{
  "brand": {
    "name": "Patient Growth OS™",
    "palette": {
      "primary": "#5B7C99",
      "secondary": "#8E8E8E",
      "black": "#000000",
      "white": "#FFFFFF",
      "offWhite": "#F8F8F8"
    }
  },
  "hero": {
    "headline": "Install a Patient Growth Engine That Compounds Month Over Month",
    "subheadline": "We help MedSpas add $250K–$500K in annual revenue per location with an AI-powered Patient Growth Operating System™ that books, rebooks, and upgrades patients automatically — while training providers to sell confidently.",
    "cta_primary": "Book a Strategy Call",
    "cta_secondary": "See How It Works",
    "background_image": "[Upload Abstract Flow Image Provided]",
    "style": "Cinematic, premium, subtle intelligence woven into luxury medspa aesthetics."
  },
  "authority": {
    "headline": "Built on a Decade of Scaling Service Businesses",
    "bullets": [
      "10+ years building AI booking and retention systems",
      "Hands-on experience training providers to sell confidently",
      "Proven MedSpa growth playbooks for multi-location operators"
    ]
  },
  "pillars": [
    {
      "title": "Predictable Pipeline",
      "description": "Never miss a lead; booked consults guaranteed."
    },
    {
      "title": "Retention on Autopilot",
      "description": "Patients return at clinical intervals without reminders."
    },
    {
      "title": "Ticket Size Growth",
      "description": "Consistent upsells drive higher per-visit revenue."
    },
    {
      "title": "Faster Ramp",
      "description": "Providers trained in weeks, not months."
    },
    {
      "title": "Clarity & Control",
      "description": "Every decision backed by live ROI data."
    }
  ],
  "deliverables": [
    "24/7 AI lead-to-booking system live in ~14 days",
    "3+ retention automations (rebook, loyalty, birthday, win-back)",
    "Smart plan templates aligned to your clinical standards",
    "Provider micro-training tracks with manager dashboards",
    "Live growth dashboard (booked, show %, rebook %, avg ticket, ROI)",
    "Playbooks for front desk, providers, and managers"
  ],
  "guarantee": {
    "headline": "The Patient Growth Guarantee™",
    "body": "If we don’t generate at least 20 booked consults and 15% higher rebooking in the first 90 days, you don’t pay until we do."
  },
  "pricing": [
    {
      "title": "Core System (OS™)",
      "setup_fee": "$8,500",
      "monthly_fee": "$4,500"
    },
    {
      "title": "With RampRight Hiring™",
      "setup_fee": "$10,500",
      "monthly_fee": "$5,400"
    }
  ],
  "roi_example": {
    "avg_ticket": "$1,200",
    "new_revenue": "$9,600/month",
    "rebooking_lift": "$72,000/year",
    "upsell_revenue": "$20,000/month",
    "total": "$300K+ annual lift per location"
  },
  "faq": [
    {
      "q": "We already have a CRM.",
      "a": "CRMs don’t book, rebook, and upsell for you. Patient Growth OS™ runs on top of your existing tools."
    },
    {
      "q": "We don’t have staff time.",
      "a": "That’s the point — this system removes admin load from staff."
    },
    {
      "q": "What if providers don’t follow it?",
      "a": "Set & Stack Planner™ makes it foolproof and Provider Boost Studio™ reinforces behavior."
    },
    {
      "q": "We’ve tried agencies before.",
      "a": "Agencies run ads. We turn marketing spend into booked visits and repeat revenue."
    }
  ]
}

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://phoebe-obi.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dba65fa1-4672-4686-a29f-7cd16f2e7ae6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
