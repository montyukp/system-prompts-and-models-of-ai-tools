---
name: uk-distressed-property-finder
description: Find motivated-seller UK property companies via Companies House (SIC 68100 and related codes, insolvency statuses, target city), shortlist them, research ownership and charges, and draft outreach to the liquidator or director, including the share-purchase (company acquisition) route. Use when the user wants to find distressed or below-market UK property deals, "criminally cheap properties", landlords exiting, insolvent property companies, or to buy a property company instead of its properties.
---

# UK distressed property finder (Companies House)

Turns the "search Companies House for distressed property companies" method into a repeatable workflow. Outputs a shortlist, a research pack per company, and outreach drafts.

## Inputs to collect first
- Target city/town/postcode area (registered-office text match)
- Budget range and strategy (buy-to-let, flip, HMO, commercial)
- Whether they have a solicitor and funding lined up (a share purchase needs both)
- Route preference: insolvent companies (contact the insolvency practitioner) or active companies with signs of distress (contact the director)

## Step 1: Build the search
Official site: https://find-and-update.company-information.service.gov.uk/ → Advanced company search.

1. **Nature of business (SIC code):** `68100` buying and selling of own real estate. Also worth running: `68209` other letting and operating of own or leased real estate, `41100` development of building projects (for developers in trouble).
2. **Company status:** tick Liquidation, Administration, Receivership, Voluntary arrangement, Insolvency proceedings. Run a second pass with Active only.
3. **Registered office address:** the target city, then Update results.
4. Pre-built URL pattern (verify filters pre-filled; fall back to manual steps if not):
   `https://find-and-update.company-information.service.gov.uk/advanced-search/get-results?registeredOfficeAddress=<CITY>&sicCodes=68100&companyStatus=liquidation&companyStatus=administration&companyStatus=insolvency-proceedings`

The "Accounts overdue" signal is **not** an advanced-search filter. Check it on each Active company's profile page ("Accounts overdue" in red) when running the Active pass.

## Step 2: Triage each result
Open the company profile and record:
- Company number, status, incorporation date, registered office
- **Insolvency tab** (if present): practitioner name and firm, appointment date, type
- **Filing history:** last accounts, confirmation statement, gazette notices (strike-off or winding-up petitions)
- **Charges tab:** lenders with registered charges. A charge means the property is mortgaged; a lender-appointed LPA receiver may be the real seller.
- **People tab:** active/resigned directors, PSCs
- Whether it owns property: ask Land Registry (title search ~£7 per title) or use the free-to-licence CCOD dataset (UK companies owning property in England and Wales)

Score each: Hot (insolvent with property confirmed, or active with overdue accounts, charges and a tired landlord), Warm, Cold.

## Step 3: Pick the right counterparty (the video skips this)
| Status | Who controls the company | Who to contact |
|---|---|---|
| Liquidation | The liquidator. Directors' powers end. | The liquidator, about buying the property assets. A share purchase is generally not on offer. |
| Administration | The administrator | The administrator or their agents |
| Receivership (LPA) | The lender's receiver | The receiver; they sell for the lender, often fast |
| Voluntary arrangement / Active but overdue | The directors | The director, by letter to the registered office |

Insolvency practitioners sell for the best price for creditors, so "motivated" does not mean "cheap". Expect competition and RICS valuations.

## Step 4: Outreach
Draft short, specific, non-pushy messages. Use "subject to contract" and never promise a price before due diligence. Templates live in the companion artifact; regenerate with the company name, number, and contact role.
- To a liquidator: ask whether property assets remain unsold, how they are being marketed, and the process and timetable for offers.
- To a director: ask whether they would consider a conversation about selling a property or the company, offering confidentiality and a quick, proof-of-funds-backed process.
- Contact by post to the registered office first. For emails and calls to named individuals, follow UK GDPR and PECR; sole traders and some partnerships count as individuals.

## Step 5: The share-purchase route (buy the company, not the properties)
Only for solvent or recoverable companies with willing directors.
- Pros: stamp duty on share transfers is 0.5% rather than SDLT on property, and one transaction can cover a portfolio. The saving can be large, but confirm the numbers with a solicitor and tax adviser for your case.
- Cons: you inherit **all** liabilities (tax, HMRC, tenant claims, undisclosed debts, lender covenants, defective compliance such as gas, electric, EPC, deposit protection). Lenders may have change-of-control clauses.
- Required: a solicitor, full legal and financial due diligence, warranties and indemnities, a share purchase agreement, and a tax review. Do not rely on the shortcut alone.

## Step 6: Hand off
Produce a table of shortlisted companies with: name, number, status, counterparty, property evidence, charges, score, next action, date. Add a risk note per company and a reminder that this is not legal, tax or financial advice.

## Guardrails
- Verify live facts on Companies House and Land Registry; do not assert ownership from the company register alone.
- Do not invent contact details. Use the registered office and the practitioner details from the Insolvency tab.
- Do not make or imply binding offers. Keep everything subject to contract and due diligence.
