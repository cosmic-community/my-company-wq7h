# My Company

![App Preview](https://imgix.cosmicjs.com/cd93dde0-fe98-11f1-8674-79a889a19eea-autopilot-photo-1519389950473-47ba0277781c-1798006766221.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A responsive consulting company website built with Next.js and [Cosmic](https://www.cosmicjs.com).

## Features
- Home page with hero, services overview, the three most recent case studies, testimonials and a call to action
- Service and case study list and detail pages
- Linked relationships between services, case studies, team members and testimonials
- Team, testimonials and contact pages
- Draft preview, SEO metadata and responsive layouts

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2b67c97b34775249a41281&clone_repository=6b2b68a27b34775249a41448)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a professional services company with services offered, team members (including photos and bios), case studies, and client testimonials.
>
> User instructions: A company website with services, team members, case studies, and testimonials"

### Code Generation Prompt

> "Build a Next.js application for a company website called "My Company". The content is managed in Cosmic CMS with the following object types: services, team-members, case-studies, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A professional, modern, responsive marketing website for a consulting company, using the existing content types: services, team-members, case-studies and testimonials. Include a home page (hero, services overview, featured case studies, testimonials, call to action), a services list and detail pages, case study list and detail pages showing the related service and team, a team page, and a contact call to action. Read all content from Cosmic."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
- Next.js 16, React 19, TypeScript
- Tailwind CSS with the typography plugin
- Cosmic SDK and `marked`

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket containing the four object types

### Installation
```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment. Set `CONTACT_EMAIL` to show an email button on the contact page.

The app imports `lib/cosmic-preview.ts`, which the Cosmic deploy adds automatically. For local development outside that deploy, create this file with a `getCosmic()` function that returns `{ cosmic, previewToken }`.

## Cosmic SDK Examples
```typescript
const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'case-studies' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
| Type | Metafields used |
|---|---|
| `services` | summary, description, image |
| `team-members` | job_title, photo, bio, services |
| `case-studies` | client_name, summary, story, featured_image, service, team |
| `testimonials` | quote, client_name, client_role, case_study |

See the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options
- **Vercel:** import the repository and add the environment variables.
- **Netlify:** use the Next.js runtime, set the build command to `bun run build` and add the environment variables.
<!-- README_END -->