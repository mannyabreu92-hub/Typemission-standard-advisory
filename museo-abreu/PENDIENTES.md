# Pendientes (saved for later)

## Keys to add in Vercel › museo-abreu › Settings › Environment Variables
Paste each key straight into Vercel (never in a chat), then redeploy.

1. **Email of the auction winners** (sent once, the morning after the auction closes)
   - `RESEND_API_KEY`: from resend.com › API Keys (the account was not found connected to this site; make or find one).
   - `AUCTION_REPORT_TO`: the museum's email address.
   - Optional: `AUCTION_REPORT_FROM`, a sender on a domain verified in Resend.
   - Without them nothing breaks: the winners list is in the dashboard (/admin › Ganadores, with CSV and WhatsApp).
2. **Museum assistant (chat)**
   - `ANTHROPIC_API_KEY`: from console.anthropic.com. Without it the chat cannot answer.

## Google (5 minutes, when you have time)
- Open search.google.com/search-console, add the site `https://museo-abreu.vercel.app`, then in Sitemaps submit `https://museo-abreu.vercel.app/sitemap.xml`.
  The sitemap already lists 454 pages (auction, 100 artist rooms, every work, Foundations) in 3 languages; this makes Google read them in days.

## Waiting on the museum
- Price of the Fundamentos collector's edition (1000 numbered, signed copies) to sell it in the Shop.
- ISBN and legal deposit number of Fundamentos (left out of the credits while "pendiente").
- Upload `tools/oscarabreu.com/index.html` to oscarabreu.com (makes it fit phones), or redirect it to /fundamentos/es.
- Winner payment and delivery steps, if they should be shown (today: "the museum contacts the winner").
- Title of the head painting (cover of Fundamentos), and which photo is *Consciousness* or *Where a Face Begins*.
- Original photos of *Crystal Identity*, *The Lost Name*, *The Signature of Memory*, *Blurred Portrait* (to show whole paintings in Fundamentos).
- The right caption for Rodríguez Urdaneta's picture (book page 11 says "The Last Supper", which is not the work shown).
- Whether the 15 A–C artists (Elvis Avilés … Jorge Checo) have a written critique in the book (pages ~26–70); if yes, send those pages.
- Optional: upload the Spanish Fundamentos Word file again in Dashboard › Full book (the site already reads the current upload correctly).

## Ideas not built yet
- Bidder sign-in (bids and collection follow the person between phone and computer).
