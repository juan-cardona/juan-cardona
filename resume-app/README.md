# Juan Jose Cardona - Resume Website

A modern, responsive resume website built with Next.js 14, TypeScript, and Tailwind CSS. Optimized for deployment on Vercel with a simple, maintainable architecture.

## Features

- 📱 Fully responsive design
- 🎨 Beautiful UI with Tailwind CSS
- 📧 Contact form with email integration (Resend API)
- 🖨️ Print-friendly styling
- ⚡ Fast performance with Next.js 14
- 🔒 Secure API routes for form handling
- 🚀 One-click deployment to Vercel

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Email Service:** Resend
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Resend account (free tier available at [resend.com](https://resend.com))

### Installation

1. Clone the repository and navigate to the resume-app directory:

```bash
cd resume-app
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the `resume-app` directory:

```bash
cp .env.example .env
```

4. Add your Resend API key to the `.env` file:

```env
RESEND_API_KEY=re_your_actual_api_key_here
```

> **Note:** Get your API key from [https://resend.com/api-keys](https://resend.com/api-keys)

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### Option 1: Deploy from GitHub (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Set the **Root Directory** to `resume-app`
6. Add your environment variable:
   - Key: `RESEND_API_KEY`
   - Value: Your Resend API key
7. Click "Deploy"

### Option 2: Deploy with Vercel CLI

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
cd resume-app
vercel
```

3. Follow the prompts and add your `RESEND_API_KEY` environment variable in the Vercel dashboard.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | Your Resend API key for sending emails | Yes |

## Project Structure

```
resume-app/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts       # Contact form API endpoint
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main resume page
├── public/                    # Static assets
├── .env.example               # Environment variables template
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Customization

### Updating Resume Content

Edit the content in `app/page.tsx`. The component is structured with clear sections:

- Header/Contact Info
- Objective
- Work Experience
- Education
- Skills
- Contact Form

### Changing Colors

The primary color and theme can be customized in `tailwind.config.ts`:

```typescript
colors: {
  primary: '#5d6bd4', // Change this to your preferred color
  dark: '#1a1a1a',
  light: '#f9fafb',
}
```

### Modifying Email Recipient

Update the recipient email in `app/api/contact/route.ts`:

```typescript
to: 'your-email@example.com',
```

### Using a Custom Domain with Resend

For production, you should:

1. Verify your domain in Resend
2. Update the `from` field in `app/api/contact/route.ts`:

```typescript
from: 'contact@yourdomain.com',
```

## Performance

This site is optimized for performance with:

- Server Components by default (only contact form is a Client Component)
- Optimized font loading via Google Fonts
- Tailwind CSS for minimal CSS bundle size
- Static generation where possible

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Juan Jose Cardona
- Email: joscardona@icloud.com
- LinkedIn: [linkedin.com/in/jjcardon](https://linkedin.com/in/jjcardon)
- Phone: +52 4773920529

---

Built with ❤️ using Next.js and Tailwind CSS
