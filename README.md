# Zenvorax landing page

Responsive, interactive landing page for the Web Development Intern task.

**Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, hand-written SVG

## Run
```bash
npm install
npm run dev
```

## WhatsApp number
Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + number, digits only) in `.env.local` or in Vercel, then redeploy.
Until it is set, WhatsApp opens with the enquiry prefilled and the visitor chooses the recipient.

## Design system
- Colours: aubergine `#2C1F33`, gold `#B9A38B`, sage `#AEA989`, ivory `#F5F1EB` (the logo keeps its official colours)
- Type: Manrope (ExtraBold for display, regular for text)
- Motion: shared easing and timing in `lib/motion.ts`; reduced-motion preferences are respected

## Structure
- `components/` page sections, `MagneticLink` and `ZBackdrop` (the page-long Z)
- `components/art/` service illustrations
- `lib/` links and motion tokens