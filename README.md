This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
gp-kio-v1
├─ components.json
├─ eslint.config.mjs
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ public
│  ├─ bg-gradients.png
│  ├─ bg-lines.svg
│  ├─ feature-1.png
│  ├─ feature-2.png
│  ├─ feature-3.png
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ hero-bg.png
│  ├─ hero-img.png
│  ├─ heroBG.png
│  ├─ herosection-img.png
│  ├─ logo.svg
│  ├─ next.svg
│  ├─ placeholder.png
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
├─ src
│  ├─ app
│  │  ├─ (auth)
│  │  │  ├─ layout.tsx
│  │  │  ├─ login
│  │  │  │  └─ page.tsx
│  │  │  ├─ privacy-policy
│  │  │  │  └─ page.tsx
│  │  │  ├─ reset-password
│  │  │  │  └─ page.tsx
│  │  │  ├─ signup
│  │  │  │  └─ page.tsx
│  │  │  └─ terms-and-conditions
│  │  │     └─ page.tsx
│  │  ├─ (dashboard)
│  │  │  ├─ company
│  │  │  │  ├─ candidates
│  │  │  │  │  ├─ page.tsx
│  │  │  │  │  └─ [id]
│  │  │  │  │     └─ page.tsx
│  │  │  │  ├─ dashboard
│  │  │  │  │  └─ page.tsx
│  │  │  │  ├─ profile
│  │  │  │  │  └─ page.tsx
│  │  │  │  └─ projects
│  │  │  │     ├─ create
│  │  │  │     │  └─ page.tsx
│  │  │  │     ├─ edit
│  │  │  │     │  └─ [id]
│  │  │  │     │     └─ page.tsx
│  │  │  │     ├─ page.tsx
│  │  │  │     └─ [id]
│  │  │  │        └─ page.tsx
│  │  │  └─ layout.tsx
│  │  ├─ (public)
│  │  │  ├─ layout.tsx
│  │  │  └─ page.tsx
│  │  ├─ api
│  │  │  └─ auth
│  │  │     └─ [...nextauth]
│  │  │        └─ route.ts
│  │  ├─ favicon.ico
│  │  ├─ globals.css
│  │  ├─ layout.tsx
│  │  ├─ robots.ts
│  │  └─ sitemap.ts
│  ├─ components
│  │  ├─ aceternity
│  │  │  ├─ card-hover-effect.tsx
│  │  │  └─ moving-border.tsx
│  │  ├─ auth
│  │  │  ├─ CVLoadingScreen.tsx
│  │  │  ├─ index.ts
│  │  │  ├─ login-form.tsx
│  │  │  ├─ reset-password
│  │  │  │  ├─ index.ts
│  │  │  │  ├─ InfoPanel.tsx
│  │  │  │  ├─ Step1_ForgotPassword.tsx
│  │  │  │  ├─ Step2_VerifyCode.tsx
│  │  │  │  ├─ Step3_ResetForm.tsx
│  │  │  │  └─ Stepper.tsx
│  │  │  └─ signup-form.tsx
│  │  ├─ billing
│  │  │  ├─ AddCardDialog.tsx
│  │  │  ├─ CreditCardUI.tsx
│  │  │  └─ UpgradePlanDialog.tsx
│  │  ├─ company
│  │  │  ├─ CompanyProfilePage.tsx
│  │  │  ├─ CompanySidebar.tsx
│  │  │  ├─ index.ts
│  │  │  ├─ LinkedInSyncDialog.tsx
│  │  │  ├─ LogoUpload.tsx
│  │  │  ├─ MagicSearchBar.tsx
│  │  │  ├─ StatusBadge.tsx
│  │  │  └─ tabs
│  │  │     ├─ BillingTab.tsx
│  │  │     ├─ GeneralInfoTab.tsx
│  │  │     ├─ index.ts
│  │  │     ├─ NotificationsTab.tsx
│  │  │     ├─ SecurityTab.tsx
│  │  │     └─ TeamMembersTab.tsx
│  │  ├─ dashboard
│  │  │  ├─ ChartsSection.tsx
│  │  │  ├─ index.ts
│  │  │  ├─ KPIStats.tsx
│  │  │  ├─ LiveFeed.tsx
│  │  │  ├─ RightPanel.tsx
│  │  │  └─ TopHeader.tsx
│  │  ├─ landing
│  │  │  ├─ ComparisonSection.tsx
│  │  │  ├─ CTASection.tsx
│  │  │  ├─ FaqSection.tsx
│  │  │  ├─ FeaturesSection.tsx
│  │  │  ├─ HeroSection.tsx
│  │  │  ├─ HowItWorksSection.tsx
│  │  │  └─ PricingSection.tsx
│  │  ├─ layout
│  │  │  ├─ footer.tsx
│  │  │  └─ navbar.tsx
│  │  ├─ legal
│  │  │  ├─ PrivacyPolicy.tsx
│  │  │  └─ TermsAndConditions.tsx
│  │  ├─ magicui
│  │  │  ├─ animated-list.tsx
│  │  │  ├─ border-beam.tsx
│  │  │  ├─ confetti.tsx
│  │  │  ├─ number-ticker.tsx
│  │  │  ├─ retro-grid.tsx
│  │  │  └─ shimmer-button.tsx
│  │  ├─ shared
│  │  │  ├─ ProjectForm.tsx
│  │  │  ├─ Providers
│  │  │  │  └─ Provider.tsx
│  │  │  ├─ Sidebar.tsx
│  │  │  └─ Wrapper
│  │  │     ├─ HeroFeaturesLayout.tsx
│  │  │     └─ PageBackground.tsx
│  │  ├─ signup
│  │  │  ├─ SignupStepper.tsx
│  │  │  ├─ Step1Role.tsx
│  │  │  ├─ Step2Details.tsx
│  │  │  └─ Step3CV.tsx
│  │  └─ ui
│  │     ├─ accordion.tsx
│  │     ├─ avatar.tsx
│  │     ├─ badge.tsx
│  │     ├─ breadcrumb.tsx
│  │     ├─ button.tsx
│  │     ├─ calendar.tsx
│  │     ├─ card.tsx
│  │     ├─ checkbox.tsx
│  │     ├─ date-picker-custom.tsx
│  │     ├─ dialog.tsx
│  │     ├─ dropdown-menu.tsx
│  │     ├─ field.tsx
│  │     ├─ form.tsx
│  │     ├─ input.tsx
│  │     ├─ label.tsx
│  │     ├─ pagination.tsx
│  │     ├─ popover.tsx
│  │     ├─ progress.tsx
│  │     ├─ radio-group.tsx
│  │     ├─ select.tsx
│  │     ├─ separator.tsx
│  │     ├─ sheet.tsx
│  │     ├─ sidebar.tsx
│  │     ├─ skeleton.tsx
│  │     ├─ slider.tsx
│  │     ├─ sonner.tsx
│  │     ├─ Stepper.tsx
│  │     ├─ switch.tsx
│  │     ├─ table.tsx
│  │     ├─ tabs.tsx
│  │     └─ textarea.tsx
│  ├─ hooks
│  │  ├─ useCompanyProfilePage.ts
│  │  ├─ useCVLoadingSteps.ts
│  │  ├─ useGeneralInfoTab.ts
│  │  ├─ useLoginForm.ts
│  │  ├─ useSecurityTab.ts
│  │  ├─ useSignupForm.ts
│  │  ├─ useSignupFormHandler.ts
│  │  └─ useTeamMembersTab.ts
│  ├─ lib
│  │  ├─ auth
│  │  │  ├─ authOptions.ts
│  │  │  └─ next-auth.d.ts
│  │  ├─ constants
│  │  │  ├─ generalInfoOptions.ts
│  │  │  ├─ index.ts
│  │  │  ├─ notificationRows.ts
│  │  │  ├─ pricingTiers.ts
│  │  │  ├─ projectStatus.ts
│  │  │  ├─ roles.ts
│  │  │  ├─ stepper.ts
│  │  │  └─ tabConfig.ts
│  │  ├─ contexts
│  │  │  ├─ CompanyContext.tsx
│  │  │  └─ ProjectContext.tsx
│  │  ├─ schemas
│  │  │  ├─ auth.schema.ts
│  │  │  ├─ company.schema.ts
│  │  │  └─ index.ts
│  │  └─ utils.ts
│  └─ types
│     ├─ auth..ts
│     ├─ billing.ts
│     ├─ common.ts
│     ├─ company.ts
│     └─ index.ts
├─ structure.txt
├─ tsconfig.json
└─ __mocks__
   └─ company.mock.ts

```#   k i o  
 