# SEO launch kit: Guru Prasad portfolio

The site code is now search-ready: titles, descriptions, canonical URLs, structured data (Person, WebSite, ProfilePage, case-study CreativeWork and breadcrumbs), `sitemap.xml`, `robots.txt`, a share image (`/og.png`) and a single `<h1>` per page that includes your name.

Code alone won't get you ranked. Google needs to **find** the site, **trust** it, and see **other sites pointing to it**. This kit covers the steps only you can take, in priority order. Total time is about 2 hours.

> **Realistic goal:** rank #1 for "Guru Prasad AI engineer", "Guru Prasad UX designer", "Guru Prasad portfolio", "Guru Prasad React developer" and similar *name + role* searches, usually within 2–8 weeks of doing steps 1–4.
>
> Generic terms like "AI engineer" or "react developer" are contested by job boards, Wikipedia and big media. Treat those as a long-term bonus that comes from articles and links (step 6), not from the site itself.
>
> "Guru Prasad" alone is a very common name. Pairing it with your roles everywhere is what makes *you* the result.

---

## 0. Deploy first

Commit and push the changes so Netlify deploys them. Then open these and check they load:

- https://prassadh-portfolio-2026.netlify.app/sitemap.xml
- https://prassadh-portfolio-2026.netlify.app/robots.txt
- https://prassadh-portfolio-2026.netlify.app/og.png

### Optional but recommended: a custom domain (about ₹800–1,200 a year)

A name domain such as `guruprasad.dev` or `guruprasad.ai` ranks and gets clicked noticeably better than `*.netlify.app`.

1. Buy the domain (Namecheap, Cloudflare, GoDaddy, or directly in Netlify under **Domains**).
2. In Netlify, go to **Site configuration → Domain management → Add a domain**, then follow the DNS steps. HTTPS is automatic.
3. Set it as the **primary domain**. Netlify then redirects the `.netlify.app` address to it.
4. In this repo, edit `lib/site.ts`, set `SITE_URL = "https://your-domain"`, then commit and deploy.
5. Do the Search Console steps below for the **new** domain.

---

## 1. Google Search Console (most important, about 10 minutes)

1. Go to https://search.google.com/search-console and sign in.
2. Choose **Add property → URL prefix** and enter `https://prassadh-portfolio-2026.netlify.app/` (or your custom domain).
3. Choose the **HTML tag** verification method. Copy only the `content="…"` value.
4. In this repo, paste it into `GOOGLE_SITE_VERIFICATION` in `lib/site.ts`. Commit, wait for Netlify to deploy, then click **Verify**.
5. In the left menu, open **Sitemaps** and submit `sitemap.xml`.
6. In **URL inspection**, paste the home URL and click **Request indexing**. Repeat for each `/work/…` page:
   - `/work/askrocky`
   - `/work/pulseiq`
   - `/work/ethiqly`
   - `/work/crimebase`
   - `/work/tripweave`
   - `/work/grahavani`
7. Check **Performance** weekly. Its queries list shows exactly which searches you appear for.

## 2. Bing Webmaster Tools (5 minutes; also covers DuckDuckGo, Yahoo and ChatGPT search)

1. Go to https://www.bing.com/webmasters.
2. Choose **Import from Google Search Console**. This takes one click once step 1 is done.
3. Submit the sitemap there as well.

## 3. LinkedIn (your strongest signal)

Google trusts LinkedIn heavily, and it is usually the #1 or #2 result for your name. Make it point to the site.

**Fix the profile URL slug.** It is currently `gurupasad0346`, which has a typo ("pasad").

- Go to **Me → View profile → Edit public profile & URL** and change it to something like `linkedin.com/in/guruprasad-ai`.
- Then update `links.linkedin` in `lib/home-data.ts` to the new URL.

**Headline**, pasted as is:

```
Senior AI Full Stack Engineer & UX Designer | RAG, Agentic AI, MCP | React, TypeScript, Python, FastAPI | ValueLabs
```

**Website** (Contact info → Website → type "Portfolio"):

```
https://prassadh-portfolio-2026.netlify.app
```

**Featured section:** add the portfolio link plus the CrimeBase, TripWeave and Grahavani live links.

**About**, pasted as is:

```
I'm Guru Prasad, a Senior AI Full Stack Engineer and UX designer in Hyderabad with 6.6+ years of building products end to end.

I design and ship AI products people actually trust: hybrid RAG with BM25, vectors and reranking; agentic workflows with LangGraph; MCP integrations; and the React and TypeScript interfaces on top, all backed by Python and FastAPI services.

Recent work:
• AskRocky — enterprise HR assistant with confidence-aware answers, citations and escalation
• PulseIQ — AI operations and knowledge governance dashboards
• CrimeBase — natural language to validated SQL analytics
• TripWeave — agentic travel planner with resumable conversations
• Grahavani — multilingual Vedic astrology app (English, Telugu, Tamil)

Portfolio and case studies: https://prassadh-portfolio-2026.netlify.app
```

**Post once:** announce the new portfolio with the link and 2–3 screenshots. Posts get indexed and send early visitors, which helps.

## 4. GitHub (https://github.com/pguru1214)

**Profile settings:**

- **Name:** `Guru Prasad`
- **Bio:** `Senior AI Full Stack Engineer & UX Designer · RAG · Agents · MCP · React · FastAPI`
- **Website:** the portfolio URL
- **Location:** Hyderabad, India

**Profile README.** Create a public repo named exactly `pguru1214` and add this as its `README.md`:

```markdown
# Hi, I'm Guru Prasad 👋

**Senior AI Full Stack Engineer & UX Designer** in Hyderabad, India.

I build AI products end to end: hybrid RAG, agentic workflows (LangGraph), MCP integrations,
and the React/TypeScript interfaces that make people trust them, on Python and FastAPI.

- 🌐 Portfolio & case studies: https://prassadh-portfolio-2026.netlify.app
- 💼 LinkedIn: https://www.linkedin.com/in/gurupasad0346/
- 🚀 Live: [CrimeBase](https://crimebase-bw3m.onrender.com/) · [TripWeave](https://tripweave-guru-demo.onrender.com/) · [Grahavani](https://vedic-jyotish-web-bfid.onrender.com/)

**Stack:** React · Next.js · TypeScript · Python · FastAPI · LangGraph · Qdrant · pgvector · PostgreSQL · Figma
```

Update the LinkedIn link if you changed the slug.

**Each project repo:** in **About** (the gear icon), set **Website** to the live app and write a description that ends with `· by Guru Prasad`. Add topics such as `rag`, `langgraph`, `fastapi`, `react`, `ai`.

**This portfolio repo:** set its Website to the portfolio URL.

## 5. Link back from your live apps

CrimeBase, TripWeave and Grahavani are real sites that Google already crawls. Add a small footer credit in each, linking to the portfolio:

```html
<a href="https://prassadh-portfolio-2026.netlify.app" rel="author">Built by Guru Prasad, AI Full Stack Engineer</a>
```

```tsx
<footer style={{ fontSize: 12, opacity: 0.7, textAlign: "center", padding: 16 }}>
  Built by <a href="https://prassadh-portfolio-2026.netlify.app" rel="author">Guru Prasad</a> · AI Full Stack Engineer
</footer>
```

## 6. Publish 2–4 articles (this is what reaches generic searches)

Post them on **dev.to**, **Medium** or **Hashnode** (all free and well indexed). Also share each one on LinkedIn.

Use the same author name, "Guru Prasad", with your bio and portfolio link in the author profile. Each article should link to its matching case study.

1. **"Hybrid RAG in production: BM25 + vectors + reranking for an enterprise HR assistant"**
   - Problem → architecture diagram → chunking choices → confidence scoring and escalation → lessons.
   - Link to `/work/askrocky`.
2. **"Text-to-SQL you can trust: validating LLM-generated SQL before it touches PostgreSQL"**
   - Schema grounding → SQL validation and allow-lists → error recovery → UX for showing the query.
   - Link to `/work/crimebase`.
3. **"Building a resumable agent with LangGraph: lessons from an AI travel planner"**
   - State graph → checkpoints → human-in-the-loop → streaming UI.
   - Link to `/work/tripweave`.
4. **"Designing AI interfaces people trust: a UX engineer's checklist"**
   - Citations, confidence, undo, latency states, accessibility. This one targets the UX designer and UI engineer searches.

## 7. Keep your name consistent everywhere

Google merges signals about "you" when the details match. Everywhere you appear (LinkedIn, GitHub, Naukri, resume, articles, app footers), use:

- **Name:** Guru Prasad
- **Title:** Senior AI Full Stack Engineer & UX Designer
- **Location:** Hyderabad, India
- **Link:** the portfolio URL

## 8. Other profiles that help (optional)

Each of these is one more trusted page about you that links to the site:

- Naukri / Instahyre / Wellfound (AngelList): add the portfolio link.
- Behance or Dribbble: post 2–3 UX case shots from the portfolio, with a link back.
- Stack Overflow / Hashnode / dev.to profile: website field.
- Resume PDF: put the portfolio link at the top. Recruiters searching your name land on it.

---

### What's already done in the code (for reference)

| Item | Where |
|---|---|
| Site URL and verification token (single place to edit) | `lib/site.ts` |
| Title template, description, keywords, Open Graph, Twitter cards, robots meta | `app/layout.tsx` |
| JSON-LD: Person + WebSite + ProfilePage | `app/page.tsx` |
| JSON-LD: CreativeWork + BreadcrumbList per case study, with unique titles and descriptions | `app/work/*/page.tsx` |
| `sitemap.xml` and `robots.txt` (generated at build) | `app/sitemap.ts`, `app/robots.ts` |
| One `<h1>` per page that includes the name or project | hero and case pages |
| 1200×630 share image, warm favicon, apple touch icon | `public/og.png`, `public/favicon.svg`, `public/apple-touch-icon.png` |
| Shorter first-visit intro (~2.0s instead of ~2.9s), all animations kept | `components/home/intro.tsx` |

To check structured data after deploy, use https://search.google.com/test/rich-results with your URL.
