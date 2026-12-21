// Proposed scope, not a claim that these features have shipped.
const rows = `
01-01|Turn local searches into calls and qualified enquiries|Service pages, location details, mobile navigation and a tested contact path|Share opening hours, service areas, logo and preferred lead channel.|Copywriting and search ranking guarantees are excluded.|sa-hub-service
01-02|Make a product range easy to browse on a phone|Category navigation, item pages, basket and checkout preview|Send a sample catalog, variants, tax and delivery rules.|Gateway onboarding and fulfillment are separate.|novabazaar
01-03|Show your strongest work to clients or recruiters|Project gallery, accessible case studies, résumé link and contact page|Choose three projects and supply publishable images and credits.|Photography and résumé writing are separate.|portfolio-website
01-04|Give one campaign a clear action and fewer distractions|Responsive campaign page, offer section, FAQ and enquiry links|Share the offer, audience, campaign source and success metric.|Media spend and conversion guarantees are excluded.|sa-hub-service
01-05|Organize articles so readers can find related advice|Post template, topic archive, article navigation and metadata|Supply sample posts, author bios and categories.|Editorial production and paid CMS plans are separate.|portfolio-website
01-06|Help learners compare courses and enquire about classes|Course index, batch schedule, instructor profiles and enquiry path|Provide course outlines, dates and sample fees.|Exam delivery and learning management integrations are separate.|edutrack
01-07|Make openings searchable by role and location|Vacancy filters, role pages and a sample application handoff|Provide job fields, posting permissions and application steps.|Recruitment and applicant screening are excluded.|sa-hub-service
01-08|Connect property listings with viewing requests|Listing cards, amenity filters, property details and visit enquiry|Share approved listing photos, locality and price bands.|Property verification and paid maps are separate.|agri-rent
01-09|Reduce back-and-forth when arranging appointments|Service picker, available-slot prototype and request confirmation|Share business hours, service durations and cancellation rules.|Calendar synchronization and SMS reminders are separate.|sa-hub-service
01-10|Explain membership tiers and guide renewals|Plan comparison, member-area prototype and renewal states|Provide entitlements, plan intervals and grace periods.|Recurring billing and production authentication require separate scope.|edutrack
01-11|Make a dated site easier to navigate without losing important content|Page inventory, responsive templates and redirect checklist|Send public URLs, brand constraints and priority user journeys.|Full content rewriting and hosting migration are excluded.|portfolio-website
01-12|Resolve a reproducible broken interaction on your website|Reproduction notes, scoped patch and regression check|Describe the browser, expected result and steps with a redacted recording.|Unrelated rebuilds and third-party outages are excluded.|portfolio-website
01-13|Keep important pages usable as content changes|Agreed content updates, link checks and change log|List the pages, expected update frequency and review owner.|Emergency response and unlimited edits are excluded.|portfolio-website
01-14|Identify why visitors wait for a page to load|Mobile audit, prioritized asset changes and before-and-after report|Provide representative URLs, target devices and performance concerns.|Hosting changes and guaranteed scores are excluded.|portfolio-website
02-01|Move a repeated spreadsheet process into a browser workflow|Task screens, validation, sample records and acceptance checklist|Share workflow steps, roles and anonymized inputs.|Native apps and production data migration are separate.|bizagent-ai
02-05|Replace manual handoffs with a tool designed around one team|Workflow map, core task prototype and handover notes|Describe who owns each step and how exceptions are handled.|Company-wide rollout and legacy migration are separate.|paperwork-pilot-ai
02-06|Validate a subscription product before investing in deployment|Onboarding, sample tenant workspace and role matrix|Share tenant boundaries, plans and onboarding steps.|Live subscriptions and compliance certification are excluded.|bizagent-ai
02-07|Keep enquiries and follow-ups in one place|Lead stages, contact views and reminder workflow prototype|Provide sales stages, assignment rules and example lead sources.|Bulk messaging and importing real customer data are separate.|bizagent-ai
02-09|See inventory, orders or workload without combining reports by hand|Filterable table, exception indicators, summary charts and sample export|Share column definitions, stock thresholds and example reports.|Live warehouse connections and production access are separate.|novabazaar
02-10|Define a reliable way for two tools to exchange data|Endpoint contract, validation cases and example requests|Describe the operations, access roles and expected response format.|Public infrastructure and ongoing monitoring are separate.|bizagent-ai
02-11|Connect an existing tool to a documented provider|Field mapping, sandbox connector and error handling notes|Share public API documentation and a redacted payload.|Provider fees and unsupported private endpoints are excluded.|bizagent-ai
03-01|Bring a repeated browser task into a small extension|Popup interface, permission inventory and local test build|Describe the supported sites and the action to simplify.|Store fees and listing approval are excluded.|changebeacon
`;
export const scopes = Object.fromEntries(
  rows
    .trim()
    .split("\n")
    .map((row) => {
      const [id, use, deliverables, input, exclude, project] = row.split("|");
      return [id, { use, deliverables, input, exclude, project }];
    }),
);
