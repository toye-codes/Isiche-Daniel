# ISICHE STORE — PRODUCT REQUIREMENTS DOCUMENT

**Document status:** Living product specification  
**Version:** 1.1  
**Product type:** Artist portfolio, service website and digital product e-commerce platform.

---

# 1. Product Overview

## 1.1 Product Description

Isiche Store is a premium website for a guitar artist, combining:

- An artist portfolio.
- A professional service enquiry platform.
- A downloadable guitar tutorial library.
- A digital guitar loop store.
- A private administration dashboard.

Visitors should be able to discover the artist, explore their work, enquire about hiring their services, preview digital products and purchase downloadable content.

The artist should have a centralized administration system for managing products, orders, customers, enquiries and website content.

Customers must be able to purchase products without creating accounts.

Only administrators have authenticated accounts.

## 1.2 Product Objectives

1. Establish a strong professional online presence for the artist.
2. Generate enquiries and service opportunities.
3. Sell guitar loops and tutorials.
4. Provide a reliable purchasing and digital delivery experience.
5. Give the artist control over products, sales and website content.
6. Maintain a scalable and maintainable technical foundation.

## 1.3 Target Users

### Website Visitors

People discovering the artist, their work, music, services and tutorials.

### Digital Product Customers

People interested in purchasing guitar loops and downloadable tutorials.

Their needs include product information, audio previews, straightforward checkout and secure digital delivery.

### Administrator / Artist

The artist manages the entire platform through a private dashboard.

Initially, there is one administrator. The architecture should not unnecessarily prevent adding another administrator in the future.

---

# 2. Website Structure

## 2.1 Public Website

| Page | Purpose |
|---|---|
| Home | Introduce the artist and direct visitors to important sections. |
| About | Present the artist's identity, background and experience. |
| Hire Me | Present services and collect professional enquiries. |
| Tutorials | Showcase downloadable guitar tutorials. |
| Loopstore | Showcase downloadable guitar loops. |
| Product Details | Provide complete information about individual products. |
| Checkout | Collect customer information and process purchases. |
| Payment Status | Communicate transaction outcomes. |
| Download Access | Provide secure access to purchased products. |

Additional pages include Privacy Policy, Terms and Conditions, and Digital Product Licensing.

## 2.2 Administration Dashboard

The administration application should contain:

- Dashboard Overview.
- Products.
- Orders.
- Customers.
- Enquiries.
- Artist Profile and Website Content.
- Notifications.
- Settings.

---

# 3. Public Website Requirements

## 3.1 Homepage

The homepage should immediately communicate the artist's identity, establish the brand aesthetic and guide visitors towards important offerings.

### Hero Section

The hero must follow the approved split-screen design reference.

**Layout:**

- Left section: Warm-white background.
- Right section: Black background with cinematic guitar photography.
- Navigation, artist introduction, headline, description and CTA on the left.
- Guitar imagery on the right with a strong black-on-black visual treatment.

### Hero Image Sequence

The hero receives an array of images.

Behaviour:

1. Display the first image initially.
2. Every five seconds, transition to the next image.
3. Use a smooth fade transition.
4. Do not loop the sequence.
5. Keep the final image visible after the sequence ends.
6. Keep navigation and text stable throughout.

Implementation should include image preloading, reduced-motion support and responsive image optimization.

### Other Homepage Sections

The homepage should provide entry points into:

- Artist introduction.
- About the artist.
- Hire Me.
- Tutorials.
- Loopstore.

The exact section arrangement and copy should support the overall visual direction.

## 3.2 About

The About page should present the artist's background, experience, musical identity and professional story.

Design direction:

- Clean editorial layout.
- Light background.
- Large rectangular photography.
- Structured biography.
- Generous whitespace.
- Minimal decorative elements.

Artist information should eventually be manageable from the admin dashboard.

## 3.3 Hire Me

The Hire Me page should present the artist's professional services and provide a clear enquiry path.

Requirements:

- Present available services.
- Explain relevant service information.
- Include a prominent enquiry CTA.
- Provide an enquiry form.
- Collect contact details and enquiry information.
- Save enquiries to the database.
- Notify the artist of new enquiries.
- Confirm successful submission to the visitor.

Exact service categories and enquiry fields remain to be finalized.

## 3.4 Tutorials

The Tutorials section showcases downloadable guitar tutorial products.

Each card should display:

- Thumbnail or video preview image.
- Play indicator where appropriate.
- Tutorial title.
- Skill level.
- Duration.
- Price.
- Purchase CTA.

Tutorials are downloadable products, not subscription-based streaming content.

Tutorial cards should follow the approved product card design while providing slightly more space for video-oriented content.

## 3.5 Loopstore

The Loopstore showcases downloadable guitar audio loops.

Each product card should display:

- Product artwork.
- Product title.
- BPM.
- Musical key.
- Duration.
- Audio format.
- Compact audio preview player.
- Price.
- Purchase CTA.

### Audio Preview

The preview player should support:

- Play.
- Pause.
- Playback progress.
- Loading states.
- Error states.

Multiple products must not play simultaneously in a confusing manner.

Desktop hover interactions may be supported, but mobile users must have explicit playback controls.

Clicking a product should navigate to its dedicated details page.

Suggested route:

`/loopstore/[product]`

---

# 4. Product Details

Every digital product should have a dedicated details page.

Requirements:

- Product title.
- Product image or thumbnail.
- Description.
- Price.
- Product metadata.
- Audio or video preview where applicable.
- Purchase CTA.
- Licensing information.
- Product-specific details.

The page should clearly communicate what the customer is purchasing.

Tutorial and loop pages should share a consistent design language while displaying their respective information.

---

# 5. Checkout and Payments

## 5.1 Checkout

Customers should not need to create accounts.

Collect:

- Full name.
- Email address.
- Phone number.

Clearly display:

- Selected product.
- Product price.
- Customer information.
- Payment action.

Paystack is the approved payment provider.

## 5.2 Payment Flow

Expected flow:

1. Customer selects a product.
2. Customer provides their information.
3. The server creates a pending order.
4. The server initializes a Paystack transaction.
5. Customer completes payment.
6. Paystack redirects the customer.
7. Backend verifies the transaction.
8. Backend processes the Paystack webhook.
9. Order status is updated.
10. Digital delivery is initiated after authoritative payment confirmation.

## 5.3 Payment Security

- Never expose Paystack secret keys in the browser.
- Verify transactions on the server.
- Verify webhook signatures.
- Do not trust frontend redirects as proof of payment.
- Use transaction references.
- Ensure webhook processing is idempotent.
- Prevent duplicate order fulfillment.
- Verify transaction amounts and currency.
- Store relevant payment references.

The webhook and server-side verification are authoritative.

The payment return page must display the outcome without independently determining payment status.

---

# 6. Digital Product Delivery

## 6.1 Delivery Requirements

After successful payment:

- Customer receives purchase confirmation.
- Customer receives a receipt or purchase summary.
- Customer receives secure access to the purchased product.
- Customer can download without creating an account.

Both loops and tutorials are downloadable products.

## 6.2 Storage and Download Security

**Approved storage service: Supabase Storage.**

Digital assets must not be exposed through permanent public URLs.

Expected approach:

1. Store private digital assets in Supabase Storage.
2. Store the storage object path in PostgreSQL.
3. Generate a unique download token after successful payment.
4. Store a hash of the token rather than the raw token.
5. Associate the token with the relevant order and product.
6. Apply expiry and optional download limits.
7. Validate the token on the server.
8. Generate a short-lived signed URL.
9. Allow the customer to download directly from Supabase Storage.

Large files should be served directly from storage rather than streamed through a Vercel application route.

## 6.3 Download Experience

The download experience should:

- Identify the purchased product.
- Provide a clear download action.
- Handle expired or invalid links.
- Handle download failures.
- Avoid exposing private storage paths or credentials.

Download expiry and download limits remain to be finalized.

---

# 7. Administration Dashboard

## 7.1 Overview

The dashboard should provide useful business information:

- Total sales.
- Number of orders.
- Revenue.
- Number of customers.
- Pending enquiries.
- Recent orders.
- Recent activity and notifications.

Only display metrics supported by actual stored data.

## 7.2 Product Management

The administrator should be able to:

- Create products.
- Edit products.
- View products.
- Publish products.
- Archive products.
- Manage prices.
- Manage descriptions and metadata.
- Upload product images.
- Upload audio files.
- Upload tutorial video files.
- Manage audio previews.
- View product status.

Product statuses:

- Draft.
- Published.
- Archived.

Unpublished and archived products must not appear as purchasable public products.

## 7.3 Order Management

The administrator should be able to:

- View orders.
- View order details.
- View purchased products.
- View customer information.
- View payment status.
- View transaction references.
- View purchase timestamps.
- View delivery and download information.

## 7.4 Customer Management

Display:

- Customer name.
- Email.
- Phone number.
- Purchase history.
- Associated orders.

Customer information must be handled securely.

## 7.5 Enquiry Management

The administrator should be able to:

- View enquiries.
- Open enquiry details.
- View contact information.
- Track enquiry status.

Final enquiry statuses remain to be determined.

## 7.6 Artist Profile and Website Content

The administrator should eventually be able to manage:

- Artist biography.
- Profile information.
- Selected photography.
- Social links.
- Relevant homepage content.

## 7.7 Notifications

Important events should generate notifications:

- New orders.
- Successful payments.
- New enquiries.
- Relevant upload failures.

## 7.8 Settings

Provide only settings with clear product requirements.

Potential settings include artist profile, website contact information, social links and digital delivery configuration.

---

# 8. Media Upload System

Media uploads are an important part of the administration experience.

The system should support:

- Audio uploads.
- Tutorial video uploads.
- Product artwork uploads.
- Multiple concurrent uploads.
- Upload progress.
- Upload speed.
- File size.
- Pause.
- Resume.
- Cancel.
- Retry.
- Success and failure states.

Supabase Storage is the approved storage provider.

The currently configured `product-media` bucket supports images and audio with a 40 MB file limit.

Do not silently assume that video uploads are already supported by the existing storage configuration. Inspect and discuss any required changes before implementation.

## 8.1 Global Upload Manager

The upload manager must remain active while the administrator navigates between dashboard pages.

Requirements:

- Mount at the application or persistent admin layout level.
- Do not mount inside individual pages if navigation would terminate uploads.
- Support multiple uploads.
- Allow minimizing and expanding the interface.
- Display progress and upload status.
- Support retry after failure.
- Clearly identify completed uploads.

Browser-refresh recovery remains a separate decision.

---

# 9. Notifications and Transactional Emails

Resend is the proposed transactional email provider.

Customer emails:

- Purchase confirmation.
- Payment confirmation.
- Receipt or purchase summary.
- Digital download access.

Administrator notifications:

- New order.
- Successful payment.
- New enquiry.
- Relevant system or upload errors.

Email delivery must be initiated by trusted backend operations.

Email failures must not incorrectly change payment status.

---

# 10. Technical Architecture

## 10.1 Approved Technology Stack

| Area | Technology |
|---|---|
| Frontend | Next.js |
| Routing | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL |
| ORM | Prisma |
| Storage | Supabase Storage |
| Admin Authentication | Supabase Auth |
| Payment | Paystack |
| Transactional Email | Resend |
| Deployment | To be confirmed |

## 10.2 Architecture

The application must follow strict feature-based architecture.

**Core principle: Feature owns its functionality; pages compose features.**

Agreed organizational structure:

```text
src/
├── app/
├── features/
│   ├── home/
│   ├── artist/
│   ├── tutorials/
│   ├── loops/
│   ├── checkout/
│   ├── payment/
│   ├── downloads/
│   ├── enquiries/
│   ├── admin/
│   └── notifications/
├── components/
│   ├── ui/
│   ├── layout/
│   └── shared/
├── hooks/
├── lib/
├── config/
└── styles/
```

Feature-specific components, hooks, services, schemas, data and types must remain within their respective feature directories.

The `app/` directory handles route definitions and page composition, not feature business logic.

Shared components should contain genuinely reusable functionality.

## 10.3 Database

PostgreSQL is the approved database.

Prisma is the approved ORM.

Core data entities include:

- Products.
- Product categories and types.
- Product media and storage paths.
- Customers.
- Orders.
- Order items.
- Payment transactions.
- Download tokens and download records.
- Enquiries.
- Artist profile and website content.
- Notifications.
- Administrator information.

The exact schema and relationships should be established before implementing new backend features.

## 10.4 Separation of Responsibilities

Separate:

- Presentation and UI.
- Feature logic.
- Application services.
- Database access.
- External integrations.
- Authentication and authorization.
- Payment verification.
- Digital delivery.

Sensitive operations must execute on the server.

The frontend must never be treated as a trusted environment.

---

# 11. Design System

## 11.1 Brand Direction

The approved aesthetic is:

- Premium.
- Minimal.
- Stylish.
- Clean.
- Contemporary.
- Editorial.
- Music-focused.

Black and white form the foundation, supported by warm neutrals and carefully selected accent colours.

The website should not become excessively dark. Most public sections should maintain a light, open appearance.

## 11.2 Approved Colour Palette

| Semantic Token | Value |
|---|---|
| background | `#FAFAF8` |
| foreground | `#111111` |
| surface | `#FFFFFF` |
| surface-muted | `#F2F1EE` |
| primary | `#111111` |
| primary-foreground | `#FFFFFF` |
| accent | `#B66A3C` |
| accent-hover | `#96502D` |
| muted | `#77736F` |
| border | `#E5E2DD` |
| input | `#FFFFFF` |
| input-border | `#D6D2CC` |
| ring | `#B66A3C` |
| success | `#287A50` |
| warning | `#A66B18` |
| destructive | `#B42318` |

All components must use semantic design tokens rather than scattered raw colour values.

## 11.3 Typography

Approved font pairing:

**Barlow Condensed**

- Display headings.
- Hero headlines.
- Major editorial statements.

**DM Sans**

- Body text.
- Navigation.
- Buttons.
- Forms.
- Product information.
- Admin interfaces.

Maintain consistent font sizes, weights, line heights and letter spacing.

## 11.4 Product Cards

Product cards should feature:

- Compact premium composition.
- Rounded container.
- Subtle shadow.
- Light background.
- Large product image within a rounded image panel.
- Product title.
- Compact metadata.
- Audio preview player for loops.
- Rounded black purchase button with white text.
- Clearly displayed price.

Tutorial cards should follow the same design language but have slightly larger dimensions.

## 11.5 Page Layouts

About, Hire Me, Tutorials and Loopstore should use:

- Light backgrounds.
- Structured content.
- Large rectangular photography.
- Generous whitespace.
- Minimal dividers and borders.
- Carefully applied accent colours.

The footer should remain minimal and consistent with the overall brand.

## 11.6 Motion Design

Use a centralized motion-token system.

Support reusable:

- Fade transitions.
- Slide transitions.
- Subtle scale transitions.
- Consistent durations.
- Consistent easing curves.

Motion should be smooth and restrained.

All animations must respect reduced-motion preferences.

---

# 12. Security and Reliability

The platform processes payments and delivers private digital assets.

Security requirements:

- Protect administrator routes.
- Keep secrets server-side.
- Validate incoming data.
- Validate product and order information on the server.
- Verify payments.
- Verify webhook signatures.
- Prevent duplicate fulfillment.
- Prevent unauthorized downloads.
- Use private storage for paid digital assets.
- Use secure download tokens.
- Avoid exposing private storage paths.
- Apply appropriate rate limiting.
- Protect customer information.
- Apply authorization checks to administrative operations.

The application should handle:

- Payment interruptions.
- Webhook retries.
- Duplicate webhook events.
- Email delivery failures.
- Upload failures.
- Expired download links.
- Missing media.
- Temporary external service failures.

---

# 13. Performance and Accessibility

The website should:

- Be responsive across desktop, tablet and mobile.
- Optimize images.
- Avoid unnecessary client-side JavaScript.
- Load media efficiently.
- Avoid layout shifts.
- Use appropriate caching.
- Provide clear loading and error states.
- Maintain accessible contrast.
- Support keyboard navigation.
- Provide visible focus states.
- Use semantic HTML.
- Provide accessible form labels and validation messages.
- Respect reduced-motion preferences.

Audio and video content should not unnecessarily block the rest of the website from loading.

---

# 14. Analytics and Business Visibility

The platform should eventually support tracking:

- Product views.
- Audio preview interactions.
- Checkout initiation.
- Successful purchases.
- Revenue.
- Product performance.
- Enquiry submissions.

The analytics provider and implementation remain undecided.

The dashboard should display meaningful metrics derived from actual application data.

---

# 15. Implementation Roadmap

Development should happen in deliberate stages.

Do not attempt to implement the entire product at once.

## Stage 1: Project Foundation

- Project architecture.
- Folder structure.
- TypeScript and application configuration.
- Tailwind theme.
- Design tokens.
- Typography.
- Motion tokens.
- Global styles.
- Architecture documentation.

## Stage 2: Public Website Frontend

Implement using mock data:

- Home.
- Hero.
- About.
- Hire Me.
- Tutorials.
- Loopstore.
- Product details.
- Footer.

Focus on visual quality, responsive behaviour and interactions.

## Stage 3: Admin Frontend

Build using mock data:

- Dashboard overview.
- Product management.
- Orders.
- Customers.
- Enquiries.
- Artist profile and content.
- Notifications.
- Settings.
- Global upload manager interface.

## Stage 4: Frontend Integration and Flow Validation

- Complete frontend interactions.
- Validate workflows using mock services.
- Establish data contracts.
- Ensure mock services can be replaced without rewriting UI components.

## Stage 5: Backend

- PostgreSQL.
- Prisma schema.
- Database relationships.
- Backend services.
- API routes and contracts.
- Administrator authentication and authorization.
- Product management.
- Customer and order management.
- Enquiry management.

## Stage 6: External Integrations

- Supabase Storage.
- Resumable uploads where appropriate.
- Paystack transaction initialization.
- Payment verification.
- Webhooks.
- Resend transactional emails.
- Secure digital downloads.

## Stage 7: Testing and Deployment

- Functional testing.
- Payment flow testing.
- Webhook testing.
- Download security testing.
- Upload testing.
- Responsive testing.
- Accessibility checks.
- Performance checks.
- Security review.
- Production deployment.

---

# 16. Decisions Yet to Be Finalized

Do not silently invent decisions in these areas.

1. Final artist identity, logo and brand copy.
2. Exact service offerings and enquiry form fields.
3. Product licensing and usage rights.
4. Supported product formats and file-size limits.
5. Payment currencies and refund workflow.
6. Administrator session and authentication configuration.
7. Download expiry and download limits.
8. Email templates and branding.
9. Analytics provider.
10. Deployment environment.
11. Browser-refresh upload recovery.
12. Final video storage and delivery configuration.

Discuss and approve these decisions before implementing the relevant features.

---

# 17. Development Principles

All contributors, including AI coding agents, must follow these rules:

1. Follow the approved feature-based architecture.
2. Do not move feature implementation into page files.
3. Reuse established design tokens.
4. Do not scatter raw colour values throughout the application.
5. Maintain the approved typography pairing.
6. Preserve the approved visual references.
7. Prioritize functional correctness and security over shortcuts.
8. Avoid unnecessary dependencies and abstractions.
9. Preserve existing working code and configurations.
10. Use mock services for frontend development until backend integration begins.
11. Define data contracts before connecting frontend and backend.
12. Never trust client-side payment status.
13. Never expose private digital assets through permanent public URLs.
14. Keep the administration experience simple.
15. Do not implement features outside the agreed scope without discussing them first.
16. Inspect the existing implementation before modifying files.
17. Do not replace established infrastructure to solve a visual design problem.

## Final Product Principle

The goal is not simply to build an attractive guitar artist website.

The goal is to build a complete, maintainable digital platform where the artist can present their work, attract clients, sell digital products, manage their business and deliver purchases securely.

This PRD is the guiding product specification for development. Update it whenever a product decision is explicitly approved or requirements change.