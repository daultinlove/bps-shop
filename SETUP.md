# Launch another shop demo

Copy index.html and company.js to a new repository with its own branding. Keep client artwork out of other deployments. Open company.js in GitHub and use the pencil to edit it.

1. Give id a unique lowercase slug. Set name, initials and a light accent color in hex.
2. Upload a transparent wide logo and a square favicon. Set logo and icon to their exact filenames, including capitalization.
3. Set the fictional hourly rate and depositPercent (0–100). Replace services and stages. Keep the last stage for delivered work.
4. Set samples to [] for an empty board or add fictional rows. Each row is [project title, service index, hours, parts dollars, stage index, paid dollars]. Indexes start at zero. Change id when reordering services or stages.
5. Enable Pages from main at the root. Test a new order, partial payment, print preview, mobile layout and reset in a new tab.

## Five-minute walkthrough

Open Project Apex. With $2,000 parts, 40% deposit and 10 hours at $100, $800 has already been recorded. Change paid to $2,000 and mark Ready. The remaining balance is $1,000 for labor. Print the estimate, then record $3,000 total and mark Delivered. Reset to repeat.

## Scope

Sales preview only. Everything committed is public. Use only sample data. The tab uses session storage and has no shared database or payment processing. A separate deployment is for presentation only. Before handling customer information add authentication, server-side permissions and validation, isolated persistent storage, backup recovery, payment history and approved invoice and tax rules.