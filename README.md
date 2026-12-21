# LACCEI Digital Portal

Independent bilingual redesign prototype prepared for academic review. The official LACCEI website is https://laccei.org/. Research and design by [Arun Kumar Gharami](https://arungharami.info/).

## Run the portal

Node.js 22 or later. The static build has no package dependencies.

```sh
npm run check
npm test
npm run dev
```

Open http://127.0.0.1:4173. Build with `npm run build` and deploy the generated `dist/` directory. The included Vercel configuration uses this command and output path. Both locale paths use trailing slashes. Keep the review deployment out of search results.

## Sections and editorial workflow

The root and `/en/` open the English homepage. Spanish begins at `/es/`. Both locales include conference and archive, searchable student opportunities, proceedings sample, initiatives, SmartLab, Academy, membership, institutional directory, leadership, news, and search. Official registrations, submissions, payments, and faculty records open separately. Some authoritative external resources use their published language.

Edit the data in `src/content.mjs`. Each source record stores its verification date. Conference milestones drive the homepage, hub, opportunity details and calendar downloads. Keep date-only records date-only. The prototype lists future student deadlines as upcoming when it cannot verify an opening date. Vercel builds a new output when the content changes. Review proposed edits in a branch before updating the demo.

| Coverage | Portal path | Authoritative source |
| --- | --- | --- |
| Conference, author deadlines and templates | /en/events/laccei-2027/ | https://laccei.org/laccei2027/ |
| Historical conferences | /en/events/ | https://laccei.org/leird2026/ and https://laccei.org/laccei2026/ |
| Student chapters and internships | /en/students/ | https://laccei.org/student-chapters/ and https://laccei.org/internships/ |
| Proceedings archive and sample records | /en/research/ | https://proceedings.laccei.org/index.php/laccei/issue/archive |
| Programs, committees and online labs | /en/initiatives/ | https://laccei.org/ and https://laccei.org/learning-engineering-and-online-laboratories/ |
| Academy and news | /en/academy/ and /en/news/ | https://academy.laccei.org/ and https://laccei.org/bulletins/ |
| Membership and institutions | /en/membership/ | https://laccei.org/membership-join-renew/ and https://laccei.org/participating-institutions/ |
| Governance, corporate documents, sponsorship | /en/about/ | https://laccei.org/about-laccei/ and https://laccei.org/corporate-documents/ |
| SmartLab | /en/smartlab/ | https://laccei-lab.vercel.app/ |
| Professor María Mercedes Larrondo-Petrie | /en/about/ | https://laccei.org/laccei-headquarters-staff/ and https://www.fau.edu/engineering/about/directory/petrie/ |
| Independent digital faculty profile | /en/about/ | https://maria-larrondo-petrie.vercel.app/ |

## Editorial review before an official launch

- The main 2027 page and the Call for Papers confirm the July 2027 event and January 29 submission date, but both contain legacy 2026 labels. The 2027 student and bootcamp pages also contain legacy dates. Confirm 2027 instructions and opening dates with the organizer. Where there is a conflict, this portal sends visitors to the main current schedule.
- The conference navigation’s registration link returned a 2026 ConfTool page. The main body’s registration link resolved to the verified 2027 ConfTool login, which the portal uses.
- The proceedings and institution directory use selected verified entries with links to the full official collections. Verify current dues and membership status before publishing badges. No fees or membership status were imported.
- Replace the labeled AI-generated conference concept image with approved event photography when available. The leadership card uses initials pending approval of a portrait.
- Check and map each legacy page and PDF before any domain migration. This prototype only links to the public sources. Preserve PDF URLs and verify redirect destinations before launch.
- Add reviewed Portuguese and French translations and connect an editorial CMS if approved. Extend browser and assistive-technology testing before claiming formal accessibility conformance.

## 90-second leadership demo

1. Open the homepage and point out the next conference dates and deadline rail. Select **Explore the conference**, then open the author resources.
2. Open **Students**, switch to **ES**, and search for **poster**. Open the student opportunity and show the official instructions and calendar file.
3. Open **Investigación**, search for **ESP32**, and highlight the official record and BibTeX download.
4. Open **SmartLab**, then visit the external lab. Finish on **Acerca de** with the independent digital profile and official FAU profile.
