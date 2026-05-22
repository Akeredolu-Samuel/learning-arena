
import { useState, useEffect, useRef } from "react";

// ── COLOR TOKENS ──────────────────────────────────────────────
const C = {
  blue: "#1a4faa",
  blueDark: "#0f2d6e",
  blueLight: "#2d6ed6",
  bluePale: "#e8f0fd",
  lemon: "#e8f000",
  lemonDark: "#c9d400",
  lemonLight: "#f5ff66",
  lemonPale: "#fafde8",
  white: "#ffffff",
  offWhite: "#f8fafc",
  gray: "#64748b",
  grayLight: "#f1f5f9",
  dark: "#0f172a",
  darkCard: "#1e293b",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
};

// ── COURSE DATA ────────────────────────────────────────────────
const COURSES = [
  {
    code: "ACC102", title: "Introduction to Financial Accounting II", units: 3,
    icon: "📊", color: "#1a4faa",
    description: "Advanced financial accounting concepts including adjustments, manufacturing accounts, and non-profit organization accounts.",
    topics: [
      {
        name: "End of Year Adjustments",
        subtopics: ["Closing Inventories", "Accruals and Prepayments"],
        duration: "3 hrs",
        notes: `<h3>End of Year Adjustments</h3>
<p><strong>Definition:</strong> End of year adjustments are accounting entries made at the close of an accounting period to ensure that revenues and expenses are recognized in the correct period according to the accrual basis of accounting.</p>
<h4>1. Closing Inventories</h4>
<p><strong>Definition:</strong> Closing inventory (also called closing stock) refers to the value of goods that remain unsold at the end of an accounting period.</p>
<p><strong>Explanation:</strong> Closing inventory is crucial because it affects both the Income Statement (Cost of Goods Sold) and the Balance Sheet (Current Assets). It is valued at the lower of cost or net realizable value (NRV) as per IAS 2.</p>
<p><strong>Formula:</strong> Cost of Goods Sold = Opening Inventory + Purchases − Closing Inventory</p>
<p><strong>Example:</strong> A business starts with ₦50,000 inventory, purchases ₦200,000 worth of goods, and ends with ₦30,000 unsold. COGS = 50,000 + 200,000 − 30,000 = ₦220,000.</p>
<p><strong>Key Points:</strong></p><ul><li>Valued at cost or NRV, whichever is lower</li><li>Affects profit calculation directly</li><li>Must be physically counted (stocktake) at year-end</li></ul>
<p><strong>Exam Tip:</strong> Always check whether the question asks for FIFO, LIFO, or Weighted Average cost method when valuing inventory.</p>
<h4>2. Accruals and Prepayments</h4>
<p><strong>Accruals Definition:</strong> Expenses incurred but not yet paid by the end of the accounting period.</p>
<p><strong>Prepayments Definition:</strong> Expenses paid in advance for a future period — they represent an asset (benefit not yet consumed).</p>
<p><strong>Accrual Example:</strong> Rent of ₦120,000 per year is due but ₦30,000 for the last quarter has not been paid. The accrual = ₦30,000 (debit Rent Expense, credit Accrued Rent).</p>
<p><strong>Prepayment Example:</strong> Insurance of ₦60,000 is paid on 1 October covering 12 months. At 31 December, 9 months remain prepaid = ₦45,000 (debit Prepaid Insurance, credit Insurance Expense).</p>
<p><strong>Key Points:</strong></p><ul><li>Accruals: expense recognized before cash is paid</li><li>Prepayments: cash paid before expense is recognized</li><li>Both ensure compliance with the matching principle</li></ul>
<p><strong>Exam Tip:</strong> Draw a timeline to figure out the correct proportion of prepayments.</p>`
      },
      {
        name: "Provision for Bad & Doubtful Debts",
        subtopics: ["Creating Provisions", "Adjusting Provisions", "Writing Off Bad Debts"],
        duration: "2 hrs",
        notes: `<h3>Provision for Bad & Doubtful Debts</h3>
<p><strong>Definition:</strong> A provision for bad and doubtful debts is an estimated amount set aside from profits to cover debts that may not be collected from customers (trade receivables).</p>
<h4>Why Is It Necessary?</h4>
<p>The prudence concept in accounting requires that potential losses be recognized as soon as they are foreseeable, even if not yet certain. This prevents overstatement of assets (receivables) and profits.</p>
<h4>Types</h4>
<ul><li><strong>Specific Provision:</strong> Created against a particular debtor known to be in financial difficulty.</li><li><strong>General Provision:</strong> A percentage applied to total receivables based on historical experience (e.g., 5% of all debtors).</li></ul>
<h4>Journal Entries</h4>
<p><strong>Creating a Provision:</strong><br/>Dr Bad Debt Expense<br/>Cr Provision for Doubtful Debts</p>
<p><strong>Writing Off a Bad Debt:</strong><br/>Dr Provision for Doubtful Debts (or Bad Debt Expense)<br/>Cr Accounts Receivable</p>
<h4>Example</h4>
<p>Debtors = ₦500,000. Management estimates 4% may be uncollectible. Provision = ₦20,000. The Income Statement is debited ₦20,000; the Balance Sheet shows Debtors at ₦480,000 net.</p>
<p><strong>Exam Tip:</strong> When the provision increases, the difference is an expense. When it decreases, the difference is income (reduction in expense).</p>`
      },
      {
        name: "Objectives & Review of Financial Statements",
        subtopics: ["Income Statement", "Balance Sheet", "Cash Flow Statement"],
        duration: "2 hrs",
        notes: `<h3>Objectives & Review of Financial Statements</h3>
<p><strong>Definition:</strong> Financial statements are formal records of the financial activities and position of a business entity, prepared at the end of each accounting period.</p>
<h4>Objectives</h4>
<ul><li>To provide useful information for decision-making (investors, creditors, management)</li><li>To show the financial position (wealth) of the business</li><li>To show profitability and performance</li><li>To ensure accountability and stewardship</li><li>To comply with legal requirements (CAMA, IFRS, GAAP)</li></ul>
<h4>Types of Financial Statements</h4>
<p><strong>1. Income Statement (P&L):</strong> Shows revenues earned and expenses incurred over a period. Net Profit = Revenue − Expenses.</p>
<p><strong>2. Statement of Financial Position (Balance Sheet):</strong> Shows what the business owns (Assets) and owes (Liabilities) at a specific date. Assets = Liabilities + Equity.</p>
<p><strong>3. Cash Flow Statement:</strong> Shows actual cash inflows and outflows classified into Operating, Investing, and Financing activities.</p>
<p><strong>4. Statement of Changes in Equity:</strong> Shows movements in owners' equity during the period.</p>
<p><strong>Exam Tip:</strong> Memorize the accounting equation: Assets = Capital + Liabilities.</p>`
      },
      {
        name: "Accounting for Manufacturing Entities",
        subtopics: ["Manufacturing Account", "Cost of Production", "Prime Cost vs Factory Cost"],
        duration: "3 hrs",
        notes: `<h3>Accounting for Manufacturing Entities</h3>
<p><strong>Definition:</strong> Manufacturing accounts are prepared by businesses that produce goods, to calculate the cost of goods manufactured before preparing the trading and profit & loss account.</p>
<h4>Structure of a Manufacturing Account</h4>
<p><strong>Prime Cost:</strong><br/>Raw Materials Consumed + Direct Labour + Direct Expenses</p>
<p><strong>Factory/Works Cost:</strong><br/>Prime Cost + Factory Overhead (rent, depreciation of machinery, factory electricity)</p>
<p><strong>Cost of Production:</strong><br/>Factory Cost + Opening WIP − Closing WIP</p>
<h4>Example</h4>
<p>Raw materials used: ₦300,000 | Direct Labour: ₦150,000 | Factory Overhead: ₦80,000 | WIP opening: ₦20,000 | WIP closing: ₦15,000</p>
<p>Prime Cost = 450,000 | Factory Cost = 530,000 | Cost of Production = 530,000 + 20,000 − 15,000 = ₦535,000</p>
<p><strong>Exam Tip:</strong> WIP (Work in Progress) appears in manufacturing accounts, NOT in the balance sheet trading section. Always add opening WIP and deduct closing WIP.</p>`
      },
      {
        name: "Non-Current Assets: Acquisition, Depreciation & Disposal",
        subtopics: ["Depreciation Methods", "Asset Disposal", "Journal Entries"],
        duration: "3 hrs",
        notes: `<h3>Non-Current Assets: Acquisition, Depreciation & Disposal</h3>
<p><strong>Definition:</strong> Non-current assets (fixed assets) are long-term assets used in the business over more than one accounting period (e.g., land, buildings, machinery, vehicles).</p>
<h4>Depreciation</h4>
<p><strong>Definition:</strong> The systematic allocation of the cost of a tangible asset over its useful life.</p>
<p><strong>Methods:</strong></p>
<ul><li><strong>Straight-Line Method (SLM):</strong> (Cost − Residual Value) ÷ Useful Life. Equal annual charge.</li><li><strong>Reducing Balance Method:</strong> Fixed % applied to book value each year. Higher charges early.</li><li><strong>Units of Production:</strong> Depreciation based on actual usage.</li></ul>
<h4>Disposal of Assets</h4>
<p>Steps: Open a Disposal Account → Transfer asset cost (Dr Disposal, Cr Asset) → Transfer accumulated depreciation (Dr Acc. Dep., Cr Disposal) → Record proceeds (Dr Bank, Cr Disposal) → Balance = Profit or Loss on disposal.</p>
<p><strong>Exam Tip:</strong> Profit on disposal = proceeds > net book value. Loss on disposal = proceeds < net book value. Both go to the Income Statement.</p>`
      },
      {
        name: "Accounts of Non-Profit Organizations",
        subtopics: ["Receipts & Payments Account", "Income & Expenditure Account", "Accumulated Fund"],
        duration: "2 hrs",
        notes: `<h3>Accounts of Non-Profit Organizations</h3>
<p><strong>Definition:</strong> Non-profit organizations (NPOs) — such as clubs, societies, charities, and associations — do not trade for profit. Their primary goal is service to members or the public.</p>
<h4>Key Financial Statements for NPOs</h4>
<p><strong>1. Receipts & Payments Account:</strong> A summary of all cash received and paid during the year. It is a cash account — not accrual-based.</p>
<p><strong>2. Income & Expenditure Account:</strong> Equivalent to the Income Statement for profit-making entities. Shows surplus (profit) or deficit (loss) for the period. Prepared on accrual basis.</p>
<p><strong>3. Balance Sheet / Statement of Financial Position:</strong> Shows assets and liabilities. Capital is called Accumulated Fund or General Fund.</p>
<h4>Key Adjustments</h4>
<ul><li>Subscriptions: adjust for arrears and prepayments</li><li>Life membership fees: spread over expected life</li><li>Bar/trading income: separate trading account</li></ul>
<p><strong>Exam Tip:</strong> Surplus = Income > Expenditure (NOT "profit"). Deficit = Expenditure > Income (NOT "loss").</p>`
      },
      {
        name: "Sales and Purchases of Business",
        subtopics: ["Goodwill", "Valuation of Business", "Realization Account"],
        duration: "2 hrs",
        notes: `<h3>Sales and Purchases of Business</h3>
<p><strong>Overview:</strong> When a business is sold or purchased, special accounting is required to record the transfer of assets, liabilities, and goodwill.</p>
<h4>Goodwill</h4>
<p><strong>Definition:</strong> The excess of the purchase price of a business over the fair value of its net identifiable assets. It represents reputation, customer base, brand, etc.</p>
<p>Goodwill = Purchase Price − Net Assets (Assets − Liabilities)</p>
<h4>Realization Account</h4>
<p>Used to close the books of a business being sold. Steps:</p>
<ol><li>Transfer all assets to the Realization Account (debit side)</li><li>Transfer all liabilities (credit side)</li><li>Record purchase consideration received</li><li>Balance = Profit or Loss on Realization (shared among partners in a partnership)</li></ol>
<p><strong>Exam Tip:</strong> Goodwill raised must be written off to partners' capital accounts in old profit-sharing ratio before admitting a new partner or dissolving.</p>`
      },
    ]
  },
  {
    code: "ACC108", title: "Nigerian Financial Landscape", units: 3,
    icon: "🏦", color: "#0f2d6e",
    description: "An overview of Nigeria's financial system, monetary policy, and the evolution of money and credit.",
    topics: [
      {
        name: "Basic Concepts of Money and Credit",
        subtopics: ["Definition of Money", "Origin of Money", "Characteristics of Money"],
        duration: "2 hrs",
        notes: `<h3>Basic Concepts of Money and Credit</h3>
<p><strong>Definition of Money:</strong> Money is anything generally accepted as a medium of exchange, measure of value, store of value, and standard of deferred payment within an economy.</p>
<h4>Origin of Money</h4>
<p>Money evolved from the barter system, where goods were exchanged directly for other goods. Problems with barter (double coincidence of wants, indivisibility) led to the use of commodity money (cowries, iron bars, salt), then metallic coins, paper currency, and now digital/electronic money.</p>
<h4>Characteristics of Money (DUPA)</h4>
<ul><li><strong>Durability:</strong> Money must withstand repeated use</li><li><strong>Uniformity:</strong> All units must be identical</li><li><strong>Portability:</strong> Easy to carry</li><li><strong>Acceptability:</strong> Universally accepted</li><li>+ Divisibility, Scarcity, Stability of Value</li></ul>
<p><strong>Exam Tip:</strong> The primary function of money is as a Medium of Exchange. The secondary functions are Store of Value and Standard of Deferred Payment.</p>`
      },
      {
        name: "Types of Money & Means of Exchange",
        subtopics: ["Commodity Money", "Fiat Money", "Digital Money", "Functions of Money"],
        duration: "2 hrs",
        notes: `<h3>Types of Money & Means of Exchange</h3>
<h4>Types of Money</h4>
<ul><li><strong>Commodity Money:</strong> Has intrinsic value (gold, silver, cowries)</li><li><strong>Fiat Money:</strong> No intrinsic value; backed by government decree (naira notes)</li><li><strong>Representative Money:</strong> Paper receipts backed by a commodity held in reserve</li><li><strong>Digital/Electronic Money:</strong> Mobile money, cryptocurrencies, CBDC</li></ul>
<h4>Four Functions of Money (MSSD)</h4>
<ol><li>Medium of Exchange — facilitates transactions</li><li>Store of Value — preserves purchasing power</li><li>Standard of Deferred Payment — credit transactions</li><li>Measure/Unit of Account — prices goods and services</li></ol>
<p><strong>Exam Tip:</strong> In exam questions, "Functions" of money = MSSD. "Characteristics" = DUPA.</p>`
      },
      {
        name: "Demand and Supply of Money",
        subtopics: ["Liquidity Preference Theory", "Keynes's Motives", "Money Supply (M1, M2, M3)"],
        duration: "2 hrs",
        notes: `<h3>Demand and Supply of Money</h3>
<h4>Demand for Money (Keynes's Three Motives)</h4>
<ul><li><strong>Transactions Motive:</strong> Holding money for everyday purchases</li><li><strong>Precautionary Motive:</strong> Holding money for unforeseen emergencies</li><li><strong>Speculative Motive:</strong> Holding money to take advantage of future investment opportunities</li></ul>
<h4>Supply of Money</h4>
<ul><li><strong>M1 (Narrow Money):</strong> Currency in circulation + demand deposits (current accounts)</li><li><strong>M2 (Broad Money):</strong> M1 + savings deposits + time deposits</li><li><strong>M3:</strong> M2 + large time deposits + institutional money funds</li></ul>
<p>In Nigeria, the CBN controls money supply through Monetary Policy Rate (MPR), Cash Reserve Ratio (CRR), and Open Market Operations (OMO).</p>
<p><strong>Exam Tip:</strong> Higher interest rates → lower demand for money (speculative) and vice versa. This is the Liquidity Preference Theory.</p>`
      },
      {
        name: "Money Creation by Commercial Banks",
        subtopics: ["Deposit Multiplication", "Reserve Requirements", "Credit Creation Process"],
        duration: "2 hrs",
        notes: `<h3>Money Creation by Commercial Banks</h3>
<p><strong>Definition:</strong> Commercial banks (Deposit Money Banks) create money through the process of credit creation — lending out a portion of deposits received while keeping a fraction as reserves.</p>
<h4>The Credit Multiplier</h4>
<p>Money Multiplier = 1 / Reserve Ratio</p>
<p><strong>Example:</strong> If CBN sets a reserve ratio of 20% and a customer deposits ₦1,000,000:</p>
<ul><li>Bank A lends out ₦800,000 (keeps ₦200,000)</li><li>Bank B receives ₦800,000, lends out ₦640,000</li><li>Total money created = ₦1,000,000 × (1/0.2) = ₦5,000,000</li></ul>
<p><strong>Limits to Credit Creation:</strong> Cash reserve ratio, liquidity ratio, central bank regulations, public confidence, volume of transactions.</p>
<p><strong>Exam Tip:</strong> The higher the reserve ratio, the lower the money multiplier — the less money banks can create.</p>`
      },
      {
        name: "Recent Developments: Nigeria's Financial System",
        subtopics: ["Cashless Policy", "FinTech in Nigeria", "Digital Banking"],
        duration: "2 hrs",
        notes: `<h3>Recent Developments: Nigeria's Financial System</h3>
<h4>CBN Cashless Policy</h4>
<p>Introduced in 2012 by the CBN, the cashless policy aims to reduce the cost of banking services, drive financial inclusion, and curb corruption by encouraging electronic payments over cash transactions.</p>
<p><strong>Key Features:</strong></p><ul><li>Cash handling charges on large deposits/withdrawals</li><li>Promotion of POS, mobile banking, internet banking</li><li>Limits on daily cash transactions</li></ul>
<h4>FinTech & Digital Banking</h4>
<p>Nigeria is Africa's largest FinTech market. Key players include Flutterwave, Paystack, Opay, Kuda Bank, and Moniepoint. The CBN has introduced the eNaira (CBDC) as part of digital currency evolution.</p>
<p><strong>Exam Tip:</strong> Relate the cashless policy to reduced money laundering, improved tax compliance, and financial inclusion for the unbanked population.</p>`
      },
      {
        name: "Quantity Theory of Money",
        subtopics: ["Fisher's Equation of Exchange", "Cambridge Approach", "Implications"],
        duration: "1.5 hrs",
        notes: `<h3>Quantity Theory of Money</h3>
<p><strong>Fisher's Equation of Exchange:</strong> MV = PT</p>
<ul><li><strong>M</strong> = Money supply</li><li><strong>V</strong> = Velocity of circulation</li><li><strong>P</strong> = Price level</li><li><strong>T</strong> = Volume of transactions</li></ul>
<p><strong>Implication:</strong> If M increases and V, T are constant, then P (price level) must increase — meaning more money supply causes inflation.</p>
<h4>Cambridge (Cash Balance) Approach</h4>
<p>M = kPY, where k is the fraction of income people hold as money and Y is real income.</p>
<p><strong>Criticism:</strong> The theory assumes V and T are constant, which is unrealistic. In reality, velocity can change, and money supply affects output, not just prices.</p>
<p><strong>Exam Tip:</strong> The QTM supports the view that "inflation is always and everywhere a monetary phenomenon" (Milton Friedman).</p>`
      },
    ]
  },
  {
    code: "BUA102", title: "Introduction to Business II", units: 2,
    icon: "💼", color: "#1a4faa",
    description: "Government-business relations, social responsibility, international business, and challenges facing Nigerian enterprises.",
    topics: [
      {
        name: "Government and Business",
        subtopics: ["Roles of Government", "Government Policies in Nigeria"],
        duration: "2 hrs",
        notes: `<h3>Government and Business</h3>
<h4>Roles of Government in Business</h4>
<ul><li><strong>Regulatory Role:</strong> Creating laws and regulations to govern business conduct (e.g., CAMA, Consumer Protection Act)</li><li><strong>Provider Role:</strong> Providing infrastructure (roads, electricity, internet) that enables business</li><li><strong>Employer Role:</strong> Government is the largest employer through public enterprises and civil service</li><li><strong>Stabilization Role:</strong> Using fiscal and monetary policy to maintain stable economic conditions</li><li><strong>Protector Role:</strong> Protecting businesses from unfair foreign competition through tariffs</li></ul>
<h4>Government Policies Towards Business in Nigeria</h4>
<ul><li>Industrial Policy — promoting local manufacturing</li><li>Trade Policy — import/export regulations, tariffs, quotas</li><li>Tax Policy — company income tax, VAT, withholding tax</li><li>Investment Policy — attracting FDI through NIPC incentives</li><li>Privatization Policy — selling state enterprises to private investors</li></ul>
<p><strong>Exam Tip:</strong> Government plays both a facilitating and controlling role in business. Know at least 5 specific policies by name.</p>`
      },
      {
        name: "Social Responsibility and Business Ethics",
        subtopics: ["CSR Definition", "Why Businesses Should Be Responsible", "Business Ethics"],
        duration: "2 hrs",
        notes: `<h3>Social Responsibility and Business Ethics</h3>
<h4>Corporate Social Responsibility (CSR)</h4>
<p><strong>Definition:</strong> CSR is the obligation of a business to act in ways that benefit not just its shareholders but also its employees, customers, community, and the environment.</p>
<h4>Why Businesses Should Be Socially Responsible</h4>
<ul><li>Improves brand reputation and public image</li><li>Attracts and retains top talent</li><li>Builds customer loyalty</li><li>Avoids government regulation</li><li>Long-term profitability is linked to social acceptance</li></ul>
<h4>Criticism of CSR</h4>
<ul><li>Milton Friedman argued that a business's only responsibility is to increase profits for shareholders</li><li>CSR activities may increase costs and reduce competitiveness</li></ul>
<h4>Business Ethics</h4>
<p><strong>Definition:</strong> A set of moral principles guiding business behavior. Ethical behavior includes honesty, fairness, transparency, and respect for stakeholders.</p>
<p><strong>Unethical Behaviors:</strong> Bribery, fraud, price-fixing, false advertising, exploitation of workers.</p>
<p><strong>Exam Tip:</strong> CSR is voluntary; legal compliance is mandatory. Know the difference.</p>`
      },
      {
        name: "International Business",
        subtopics: ["Foundations of International Business", "Barriers to Trade", "Globalization"],
        duration: "2 hrs",
        notes: `<h3>International Business</h3>
<h4>Foundations of International Business</h4>
<p>International business refers to commercial transactions — trade, investment, and services — that cross national borders. It is driven by comparative advantage, resource differences, and market expansion needs.</p>
<h4>How to Engage in International Business</h4>
<ul><li>Exporting and Importing</li><li>Licensing and Franchising</li><li>Joint Ventures</li><li>Foreign Direct Investment (FDI)</li><li>Multinational Corporations (MNCs)</li></ul>
<h4>Barriers to International Trade</h4>
<ul><li><strong>Tariff Barriers:</strong> Import duties and taxes</li><li><strong>Non-Tariff Barriers:</strong> Quotas, embargoes, standards, licensing requirements</li><li><strong>Political Barriers:</strong> Trade wars, sanctions</li><li><strong>Cultural Barriers:</strong> Language, religion, values</li><li><strong>Currency Risk:</strong> Exchange rate fluctuations</li></ul>
<h4>Globalization</h4>
<p>The increasing integration of world economies through trade, investment, technology, and people movement. Benefits: market expansion, technology transfer, competition. Risks: exploitation, cultural erosion, dependency.</p>
<p><strong>Exam Tip:</strong> Nigeria's major trade partners include China, USA, India, and EU. Know key export commodities (crude oil) and imports (machinery, chemicals).</p>`
      },
      {
        name: "Problems of Nigerian Enterprises",
        subtopics: ["Symptoms of Failure", "Causes of Failure", "Suggestions for Improvement"],
        duration: "1.5 hrs",
        notes: `<h3>Problems of Nigerian Enterprises</h3>
<h4>Symptoms of Business Failure</h4>
<ul><li>Declining profits and revenue</li><li>Cash flow problems and inability to pay debts</li><li>Loss of key staff</li><li>Customer complaints and loss of market share</li><li>Accumulation of unsold inventory</li></ul>
<h4>Causes of Business Failure in Nigeria</h4>
<ul><li>Poor management and lack of business skills</li><li>Inadequate capital and financing</li><li>Unstable government policies and regulations</li><li>Poor infrastructure (electricity, roads)</li><li>Competition from cheap imports</li><li>Corruption and insecurity</li><li>Limited access to technology</li></ul>
<h4>Suggestions for Improvement</h4>
<ul><li>Improve entrepreneurship education</li><li>Provide access to affordable credit (DBN, BOI)</li><li>Invest in infrastructure</li><li>Enforce anti-corruption measures</li><li>Encourage technology adoption</li><li>Promote made-in-Nigeria initiatives</li></ul>
<p><strong>Exam Tip:</strong> Always link problems to specific Nigerian context — NEPA/PHCN power outages, multiple taxation, import duty evasion.</p>`
      },
    ]
  },
  {
    code: "BUS102", title: "Introduction to Organisation & Organisation Theory", units: 2,
    icon: "🏢", color: "#0f2d6e",
    description: "Understanding organizational structures, theories, conflict management, and leadership in modern organizations.",
    topics: [
      {
        name: "Introduction to Organization",
        subtopics: ["Definition", "Types of Organizations"],
        duration: "2 hrs",
        notes: `<h3>Introduction to Organization</h3>
<p><strong>Definition:</strong> An organization is a structured group of people working together to achieve common goals. It involves coordinating activities, resources, and people through a formal structure.</p>
<h4>Types of Organizations</h4>
<ul><li><strong>Formal Organization:</strong> Deliberately planned structure with defined roles (companies, government agencies)</li><li><strong>Informal Organization:</strong> Naturally emerging social relationships among people within an organization</li><li><strong>Public Organization:</strong> Owned and controlled by government (NNPC, CBN)</li><li><strong>Private Organization:</strong> Owned by individuals or private groups (Dangote Group, GTBank)</li><li><strong>Non-Profit Organization:</strong> Operates for social benefit (NGOs, charities)</li></ul>
<p><strong>Exam Tip:</strong> Know the difference between formal and informal organization. Formal = planned structure; Informal = natural social groupings.</p>`
      },
      {
        name: "Organizational Structure & Design",
        subtopics: ["Concept of Structure", "Bureaucratic vs Organic", "Tall vs Flat Structure"],
        duration: "2 hrs",
        notes: `<h3>Organizational Structure & Design</h3>
<p><strong>Concept of Structure:</strong> Organizational structure defines how activities, roles, authority, and responsibilities are coordinated and controlled within an organization.</p>
<h4>Key Structural Concepts</h4>
<ul><li><strong>Chain of Command:</strong> Line of authority from top to bottom</li><li><strong>Span of Control:</strong> Number of subordinates a manager directly supervises</li><li><strong>Centralization:</strong> Decision-making concentrated at top</li><li><strong>Decentralization:</strong> Decision-making distributed to lower levels</li><li><strong>Departmentalization:</strong> Grouping by function, product, geography, or customer</li></ul>
<h4>Types of Structure</h4>
<ul><li><strong>Functional Structure:</strong> Grouped by department (Finance, HR, Marketing)</li><li><strong>Divisional Structure:</strong> Grouped by product/region</li><li><strong>Matrix Structure:</strong> Dual authority (functional + project)</li><li><strong>Flat Structure:</strong> Few layers, wide span of control</li><li><strong>Tall Structure:</strong> Many layers, narrow span of control</li></ul>
<p><strong>Exam Tip:</strong> Matrix structure has two bosses — functional manager and project manager. This can cause role conflict.</p>`
      },
      {
        name: "Theories of Organization",
        subtopics: ["Classical Theory", "Human Relations Theory", "Systems Theory", "Contingency Theory"],
        duration: "2 hrs",
        notes: `<h3>Theories of Organization</h3>
<h4>1. Classical Theory (Scientific Management)</h4>
<p>Proposed by F.W. Taylor. Focus on efficiency, standardization, division of labor. Workers are motivated by money.</p>
<h4>2. Administrative Theory</h4>
<p>Henri Fayol's 14 Principles of Management: Division of work, Authority, Discipline, Unity of Command, Unity of Direction, Subordination of individual interest, Remuneration, Centralization, Scalar chain, Order, Equity, Stability, Initiative, Esprit de corps.</p>
<h4>3. Bureaucratic Theory</h4>
<p>Max Weber proposed an ideal bureaucracy with: clear hierarchy, formal rules, impersonality, specialization, merit-based appointments.</p>
<h4>4. Human Relations Theory</h4>
<p>Elton Mayo (Hawthorne Studies) found that social factors and belonging motivate workers more than just money.</p>
<h4>5. Systems Theory</h4>
<p>Organizations are open systems interacting with their environment. Inputs → Process → Outputs → Feedback.</p>
<h4>6. Contingency Theory</h4>
<p>No one best way to organize. The best structure depends on the situation (environment, technology, size).</p>
<p><strong>Exam Tip:</strong> Link each theorist to their theory: Taylor = Scientific; Fayol = Administrative; Weber = Bureaucratic; Mayo = Human Relations.</p>`
      },
      {
        name: "Conflict, Change, Authority & Leadership",
        subtopics: ["Conflict Resolution", "Change Management", "Authority vs Power", "Leadership Styles"],
        duration: "2 hrs",
        notes: `<h3>Conflict, Change, Authority & Leadership</h3>
<h4>Organizational Conflict</h4>
<p><strong>Causes:</strong> Scarce resources, role ambiguity, communication breakdown, different values, personality clashes.</p>
<p><strong>Resolution Strategies:</strong> Negotiation, mediation, arbitration, collaboration, compromise, avoidance, accommodation.</p>
<h4>Change Management</h4>
<p>Lewin's Change Model: Unfreeze → Change → Refreeze. Kotter's 8-Step Model for leading change in organizations.</p>
<p><strong>Resistance to Change:</strong> Fear of job loss, comfort with status quo, lack of trust, poor communication.</p>
<h4>Authority vs Power</h4>
<ul><li><strong>Authority:</strong> Legitimate, positional right to give orders (comes with the job title)</li><li><strong>Power:</strong> Ability to influence others' behavior (can exist without authority)</li><li><strong>French & Raven's Power Types:</strong> Coercive, Reward, Legitimate, Referent, Expert</li></ul>
<h4>Leadership Styles</h4>
<ul><li>Autocratic: Leader decides alone</li><li>Democratic: Leader involves team</li><li>Laissez-Faire: Leader delegates all</li><li>Transformational: Leader inspires and motivates</li><li>Transactional: Leader uses rewards/punishments</li></ul>
<p><strong>Exam Tip:</strong> Transformational leadership is most effective in dynamic, innovative environments. Transactional leadership suits stable, routine environments.</p>`
      },
    ]
  },
  {
    code: "ECO102", title: "Principles of Economics II", units: 2,
    icon: "📈", color: "#1a4faa",
    description: "Macroeconomic principles including national income, monetary policy, fiscal policy, inflation, and unemployment.",
    topics: [
      {
        name: "Introduction to Macroeconomics",
        subtopics: ["Scope of Macroeconomics", "Key Macroeconomic Variables"],
        duration: "1.5 hrs",
        notes: `<h3>Introduction to Macroeconomics</h3>
<p><strong>Definition:</strong> Macroeconomics is the branch of economics that studies the economy as a whole — aggregate output, employment, price levels, and growth.</p>
<h4>Key Macroeconomic Variables</h4>
<ul><li><strong>GDP (Gross Domestic Product):</strong> Total value of goods and services produced in a country in a year</li><li><strong>Inflation Rate:</strong> Rate at which the general price level is rising</li><li><strong>Unemployment Rate:</strong> Percentage of labor force without jobs</li><li><strong>Interest Rate:</strong> Cost of borrowing money</li><li><strong>Exchange Rate:</strong> Value of one currency relative to another</li><li><strong>Balance of Payments:</strong> Record of all economic transactions between a country and the rest of the world</li></ul>
<p><strong>Exam Tip:</strong> Macroeconomics vs Microeconomics: Macro = economy-wide; Micro = individual firms and consumers.</p>`
      },
      {
        name: "Circular Flow Model & National Income",
        subtopics: ["Two-Sector Model", "National Income Measurement", "GDP vs GNP"],
        duration: "2 hrs",
        notes: `<h3>Circular Flow Model & National Income</h3>
<h4>Circular Flow of Income</h4>
<p>Shows how money flows between households and firms. Households provide factors of production (land, labor, capital, enterprise) and receive factor payments (rent, wages, interest, profit). They use this income to buy goods and services from firms.</p>
<h4>Injections and Leakages</h4>
<ul><li><strong>Injections:</strong> Investment (I), Government Spending (G), Exports (X)</li><li><strong>Leakages:</strong> Savings (S), Taxation (T), Imports (M)</li><li>Equilibrium: I + G + X = S + T + M</li></ul>
<h4>Measuring National Income</h4>
<ul><li><strong>Output Method:</strong> Sum of value added in all industries</li><li><strong>Income Method:</strong> Sum of all factor incomes (wages + rent + interest + profit)</li><li><strong>Expenditure Method:</strong> GDP = C + I + G + (X − M)</li></ul>
<p><strong>GDP vs GNP:</strong> GDP = total production within the country. GNP = GDP + net income from abroad.</p>
<p><strong>Exam Tip:</strong> Nigeria uses GDP as the primary measure. GDP in 2024 was approximately $362 billion — one of Africa's largest economies.</p>`
      },
      {
        name: "Consumption Function & Theory of Multiplier",
        subtopics: ["MPC and MPS", "The Keynesian Multiplier", "Paradox of Thrift"],
        duration: "2 hrs",
        notes: `<h3>Consumption Function & Theory of Multiplier</h3>
<h4>Consumption Function</h4>
<p>C = a + bY, where a = autonomous consumption, b = MPC (Marginal Propensity to Consume), Y = income.</p>
<p><strong>MPC:</strong> Fraction of additional income spent on consumption. MPC + MPS = 1.</p>
<h4>Keynesian Multiplier</h4>
<p>k = 1 / (1 − MPC) = 1 / MPS</p>
<p>Shows how an initial injection of spending leads to a larger increase in national income.</p>
<p><strong>Example:</strong> MPC = 0.8, MPS = 0.2. Government spends ₦1 billion. Multiplier = 1/0.2 = 5. Total increase in income = ₦5 billion.</p>
<h4>Paradox of Thrift</h4>
<p>If all individuals try to save more, total national income falls, making everyone worse off collectively — savings don't increase. This contradicts the idea that saving is always good.</p>
<p><strong>Exam Tip:</strong> Higher MPC → larger multiplier → government spending has more impact on the economy.</p>`
      },
      {
        name: "Monetary Policy, Fiscal Policy & Inflation",
        subtopics: ["Monetary Policy Tools", "Fiscal Policy Tools", "Types of Inflation"],
        duration: "2 hrs",
        notes: `<h3>Monetary Policy, Fiscal Policy & Inflation</h3>
<h4>Monetary Policy</h4>
<p>Actions by the Central Bank of Nigeria (CBN) to control money supply and interest rates to achieve macroeconomic goals.</p>
<p><strong>Tools:</strong> MPR (Monetary Policy Rate), Open Market Operations (buying/selling government bonds), Cash Reserve Ratio (CRR), Liquidity Ratio.</p>
<h4>Fiscal Policy</h4>
<p>Government decisions on taxation and spending to influence the economy. Expansionary fiscal policy: ↑G, ↓T → stimulate growth. Contractionary: ↓G, ↑T → reduce inflation.</p>
<h4>Inflation</h4>
<p><strong>Definition:</strong> Persistent rise in the general price level of goods and services.</p>
<ul><li><strong>Demand-Pull Inflation:</strong> Too much money chasing too few goods</li><li><strong>Cost-Push Inflation:</strong> Rising production costs pushed into prices</li><li><strong>Hyperinflation:</strong> Extremely rapid inflation (e.g., Zimbabwe 2008)</li></ul>
<p><strong>Nigeria's Inflation:</strong> Nigeria has experienced high inflation driven by fuel subsidy removal, naira devaluation, and food supply disruptions.</p>
<h4>Unemployment</h4>
<ul><li>Frictional, Structural, Cyclical, Seasonal unemployment types</li><li>Phillips Curve: trade-off between inflation and unemployment</li></ul>
<p><strong>Exam Tip:</strong> Stagflation = high inflation + high unemployment simultaneously (no trade-off). Nigeria has experienced stagflation.</p>`
      },
    ]
  },
  {
    code: "EHR102", title: "Introduction to Employment Relations", units: 2,
    icon: "👥", color: "#0f2d6e",
    description: "Fundamentals of human resource management, staffing, wages, training, and employee performance evaluation.",
    topics: [
      {
        name: "HRM: Meaning, Definition & Historical Evolution",
        subtopics: ["Evolution of HRM", "Functions of HRM", "HRM vs Personnel Management"],
        duration: "2 hrs",
        notes: `<h3>HRM: Meaning, Definition & Historical Evolution</h3>
<p><strong>Definition:</strong> Human Resource Management (HRM) is the strategic approach to the effective management of people in an organization so that they help the organization gain a competitive advantage.</p>
<h4>Historical Evolution</h4>
<ul><li><strong>Industrial Revolution (1800s):</strong> Workers seen as machines; no rights or welfare</li><li><strong>Scientific Management (1900s):</strong> Taylor's time-and-motion studies; efficiency focus</li><li><strong>Human Relations Movement (1930s):</strong> Mayo's Hawthorne studies; social needs matter</li><li><strong>Personnel Management (1940s–1970s):</strong> Welfare, record-keeping, compliance</li><li><strong>Modern HRM (1980s–present):</strong> Strategic partner; talent management, culture, engagement</li></ul>
<h4>Functions of HRM</h4>
<p>Manpower Planning, Recruitment & Selection, Training & Development, Performance Appraisal, Compensation Management, Employee Relations, Health & Safety, Separation/Exit Management.</p>
<p><strong>Exam Tip:</strong> HRM is strategic and proactive; Personnel Management is administrative and reactive.</p>`
      },
      {
        name: "Staffing Process",
        subtopics: ["Job Analysis", "Recruitment", "Selection", "Induction"],
        duration: "2 hrs",
        notes: `<h3>Staffing Process</h3>
<h4>Job Analysis</h4>
<p>The systematic process of collecting information about a job's duties, responsibilities, required skills, and working conditions. Produces two outputs:</p>
<ul><li><strong>Job Description:</strong> What the job involves (duties, responsibilities)</li><li><strong>Job Specification:</strong> What the person needs (qualifications, experience, skills)</li></ul>
<h4>Recruitment</h4>
<p>Process of attracting qualified candidates. <strong>Internal Recruitment:</strong> Promotions, transfers. <strong>External Recruitment:</strong> Advertisements, employment agencies, campus recruitment, headhunting.</p>
<h4>Selection</h4>
<p>Choosing the best candidate from applicants. Steps: Application screening → Testing → Interview → Background checks → Medical examination → Appointment.</p>
<h4>Induction (Orientation)</h4>
<p>Introducing a new employee to the organization, colleagues, policies, and job role. Reduces anxiety, improves early productivity, and decreases turnover.</p>
<p><strong>Exam Tip:</strong> Recruitment = attracting candidates. Selection = choosing among candidates. They are different processes.</p>`
      },
      {
        name: "Wages, Training, Performance & Motivation",
        subtopics: ["Wage Determination", "Training Methods", "Performance Appraisal", "Motivation Theories"],
        duration: "2 hrs",
        notes: `<h3>Wages, Training, Performance & Motivation</h3>
<h4>Wages and Salaries Administration</h4>
<p>Wage = payment for manual/hourly work. Salary = fixed monthly payment for white-collar workers. Determined by: market rates, job evaluation, collective bargaining, minimum wage legislation.</p>
<p><strong>Nigeria's National Minimum Wage (2024):</strong> ₦70,000 per month.</p>
<h4>Training and Development</h4>
<ul><li><strong>On-the-Job Training:</strong> Apprenticeship, job rotation, coaching, mentoring</li><li><strong>Off-the-Job Training:</strong> Conferences, workshops, e-learning, university courses</li></ul>
<h4>Performance Appraisal</h4>
<p>Systematic review of an employee's performance. Methods: Rating scales, 360-degree feedback, Management by Objectives (MBO), Behaviorally Anchored Rating Scales (BARS).</p>
<h4>Motivation Theories</h4>
<ul><li><strong>Maslow's Hierarchy of Needs:</strong> Physiological → Safety → Social → Esteem → Self-Actualization</li><li><strong>Herzberg's Two-Factor Theory:</strong> Hygiene factors prevent dissatisfaction; Motivators create satisfaction</li><li><strong>McGregor's Theory X & Y:</strong> X = workers are lazy (authoritarian); Y = workers are self-motivated (democratic)</li></ul>
<p><strong>Exam Tip:</strong> Herzberg: salary is a hygiene factor (not a motivator). Achievement and recognition are true motivators.</p>`
      },
    ]
  },
  {
    code: "GNS104", title: "Use of Yoruba Language and Culture", units: 2,
    icon: "🗣️", color: "#1a4faa",
    description: "Basic communication concepts in Yoruba language, culture, traditions, and values.",
    topics: [
      {
        name: "Yoruba Phonetics & Language Structure",
        subtopics: ["Àwọn ìró èdè Yorùbá", "Tones in Yoruba", "Parts of Speech"],
        duration: "2 hrs",
        notes: `<h3>Yoruba Phonetics & Language Structure</h3>
<h4>Àwọn ìró èdè Yorùbá (Yoruba Phonetics)</h4>
<p>Yoruba is a tonal language. The meaning of a word changes with tone. There are three tones:</p>
<ul><li><strong>Àárọ̀ (Low Tone):</strong> Marked with a grave accent (à, è, ì, ò, ù)</li><li><strong>Gíga (High Tone):</strong> Marked with an acute accent (á, é, í, ó, ú)</li><li><strong>Àárọ̀-gíga (Mid Tone):</strong> No accent mark (a, e, i, o, u)</li></ul>
<p><strong>Example:</strong> Oko = farm/husband/vehicle (meaning differs by tone). Context and tone determine meaning.</p>
<h4>Ìsọrí ọrọ (Parts of Speech)</h4>
<ul><li>Orúkọ (Noun), Orúkọ-àpèjúwe (Adjective), Ọrọ-ìṣe (Verb), Ọrọ-àfikún (Adverb), Ọrọ-asopọ (Conjunction), Ọrọ-aṣèdájú (Preposition)</li></ul>
<h4>Gbólóhùn èdè Yorùbá (Yoruba Sentences)</h4>
<p>Basic Yoruba sentence structure: Subject + Verb + Object (SVO), same as English.</p>
<p>Mo jẹun = I eat food | Bọ́lá nṣiṣẹ = Bola is working</p>
<p><strong>Exam Tip:</strong> In Yoruba exams, always pay attention to tone marks. Wrong tone = wrong word = wrong meaning.</p>`
      },
      {
        name: "Yoruba Culture & Traditions",
        subtopics: ["Traditional Food", "Festivals", "Naming Ceremonies", "Proverbs"],
        duration: "2 hrs",
        notes: `<h3>Yoruba Culture & Traditions</h3>
<h4>Oúnjẹ ilẹ Yorùbá (Traditional Food)</h4>
<p>Yoruba traditional foods include: Amala (yam flour/plantain flour), Eba (cassava), Ewedu soup, Gbegiri, Iyan (pounded yam), Moin-moin, Àkàrà (bean cakes), Ogi/Akamu (pap).</p>
<h4>Àwọn ìbò nílẹ Yorùbá (Yoruba Festivals)</h4>
<ul><li><strong>Osun-Osogbo Festival:</strong> UNESCO-recognized annual festival at Osun groove</li><li><strong>Egungun Festival:</strong> Ancestral masquerade festival</li><li><strong>Oro Festival:</strong> Night festival for male adults</li><li><strong>Ogun Festival:</strong> Celebration of the god of iron</li></ul>
<h4>Ìfúnnilórúkọ (Naming Ceremonies)</h4>
<p>Performed 7 days after birth for girls, 8-9 days for boys. Elder gives symbolic items: water (life), obi (kola nut - long life), orogbo (bitter kola - health), ataare (alligator pepper - wisdom). The child is given a name that has deep meaning.</p>
<h4>Òwe àti àkànlò-èdè (Proverbs)</h4>
<p>"Ọmọ tó bá fẹ́ mọ ìdílé rẹ̀ gbọdọ̀ bẹ̀rẹ̀ ìbéèrè lọ́wọ́ àgbàlagbà" — A child who wants to know their family history must ask the elders. (Respect for elders and oral tradition.)</p>
<p><strong>Exam Tip:</strong> Yoruba proverbs often contain wisdom about respect, community, and moral conduct. Understand the meaning, don't just memorize.</p>`
      },
    ]
  },
  {
    code: "GNS112", title: "Nigerian Peoples and Culture", units: 2,
    icon: "🇳🇬", color: "#0f2d6e",
    description: "Nigerian history, culture, ethnic groups, colonial experience, and contemporary socio-political developments.",
    topics: [
      {
        name: "Nigerian History, Culture and Arts up to 1800",
        subtopics: ["Yoruba Civilization", "Hausa-Fulani Emirate", "Igbo Society", "Ethnic Minorities"],
        duration: "2 hrs",
        notes: `<h3>Nigerian History, Culture and Arts up to 1800</h3>
<h4>Pre-Colonial Nigerian Societies</h4>
<p><strong>Yoruba Civilization:</strong> Organized into city-states (Ife, Oyo, Benin, Ijebu). The Oyo Empire was one of West Africa's most powerful states with a constitutional monarchy (Alaafin + Oyo Mesi council). Renowned for bronze casting and oral tradition.</p>
<p><strong>Hausa-Fulani:</strong> Hausa city-states (Kano, Zaria, Katsina, Gobir) were major trans-Saharan trade centers. The Fulani Jihad of 1804 (led by Usman Dan Fodio) created the Sokoto Caliphate, unifying the north under Islamic rule.</p>
<p><strong>Igbo Society:</strong> Largely acephalous (no centralized authority). Village democracy with councils of elders. The Aro trading network dominated eastern trade. Nri Kingdom was a major cultural center.</p>
<p><strong>Ethnic Minorities:</strong> Nupe, Tiv, Kanuri, Ibibio, Ijaw, Efik — each with distinct cultures, governance systems, and contributions.</p>
<p><strong>Exam Tip:</strong> Nigeria has over 250 ethnic groups and 500+ languages. The three dominant groups (Yoruba, Hausa-Fulani, Igbo) represent about 70% of the population.</p>`
      },
      {
        name: "Nigeria Under Colonial Administration",
        subtopics: ["British Colonization", "Amalgamation of 1914", "Indirect Rule"],
        duration: "2 hrs",
        notes: `<h3>Nigeria Under Colonial Administration</h3>
<h4>British Colonization</h4>
<p>British interest began with the abolition of the slave trade (1807) and grew with legitimate trade (palm oil, groundnuts). Lagos was annexed in 1861. The Royal Niger Company (1886) controlled the Niger Delta. By 1900, Britain had established the Protectorate of Northern and Southern Nigeria.</p>
<h4>Amalgamation of 1914</h4>
<p>Lord Lugard amalgamated the Northern and Southern Protectorates into one entity — Nigeria — on January 1, 1914, primarily for administrative convenience and economic reasons (the profitable south could subsidize the north). Many argue this was the root of Nigeria's ethnic and political tensions.</p>
<h4>Indirect Rule</h4>
<p>Lord Lugard's system of governing through existing traditional rulers. Worked well in the north (strong emirs). Failed in Igboland (no chiefs to rule through — led to the 1929 Women's Riots) and was less effective in Yorubaland.</p>
<p><strong>Exam Tip:</strong> Lugard = Indirect Rule + Amalgamation of 1914. Both are frequently tested.</p>`
      },
      {
        name: "Re-orientation, Moral Values & Contemporary Issues",
        subtopics: ["National Values", "Cultism & Social Vices", "Lagos State History", "Judiciary & Rights"],
        duration: "2 hrs",
        notes: `<h3>Re-orientation, Moral Values & Contemporary Issues</h3>
<h4>National Re-orientation Programmes</h4>
<ul><li><strong>Operation Feed the Nation (OFN) 1976:</strong> Gowon's agricultural self-sufficiency drive</li><li><strong>Green Revolution 1980:</strong> Shagari's agriculture program</li><li><strong>War Against Indiscipline (WAI) 1984:</strong> Buhari's military government anti-corruption/indiscipline drive</li><li><strong>WAIC (WAI + Corruption) 1985:</strong> Extended version under Babangida</li></ul>
<h4>Cultism & Social Vices</h4>
<p>Secret cults originated in Nigerian universities (Pyrates Confraternity, 1952, founded by Wole Soyinka). They have since degenerated into violent criminal gangs. Effects: insecurity, deaths, disruption of education. Control measures: strong security presence, student counseling, community engagement.</p>
<h4>Lagos State</h4>
<p>Lagos became a British colony in 1861. It was Nigeria's capital until 1991 when Abuja took over. Lagos is Nigeria's economic capital and most populous state (~25 million people). The Oba of Lagos is the traditional ruler.</p>
<p><strong>Exam Tip:</strong> The Judiciary protects fundamental rights enshrined in Chapter IV of Nigeria's 1999 Constitution (as amended).</p>`
      },
    ]
  },
  {
    code: "INS104", title: "Introduction to Insurance", units: 2,
    icon: "🛡️", color: "#1a4faa",
    description: "Fundamental principles of insurance, risk management, and the structure of the Nigerian insurance market.",
    topics: [
      {
        name: "Nature and Concepts of Risk & Insurance",
        subtopics: ["Definition of Risk", "Risk Management", "Concepts of Insurance"],
        duration: "2 hrs",
        notes: `<h3>Nature and Concepts of Risk & Insurance</h3>
<h4>Definition of Risk</h4>
<p>Risk is the possibility that an actual outcome will differ from an expected outcome — specifically, the chance of loss or harm. In insurance, risk must be measurable and have a financial consequence.</p>
<h4>Types of Risk</h4>
<ul><li><strong>Pure Risk:</strong> Only possibility of loss or no loss (fire, death, accident) — insurable</li><li><strong>Speculative Risk:</strong> Possibility of gain or loss (gambling, investments) — not insurable</li><li><strong>Fundamental Risk:</strong> Affects large groups (earthquake, flood, pandemic)</li><li><strong>Particular Risk:</strong> Affects individuals (car theft, house fire)</li></ul>
<h4>Risk Management</h4>
<p>Process of identifying, assessing, and controlling risks. Strategies: Risk Avoidance, Risk Reduction, Risk Transfer (insurance), Risk Retention (self-insurance).</p>
<h4>Insurance Concept</h4>
<p><strong>Definition:</strong> A contract whereby one party (insurer) agrees to compensate another party (insured) for a specified loss in exchange for payment of a premium.</p>
<p><strong>Pool of risks:</strong> Insurance works by pooling many policyholders' premiums so that the few who suffer losses are compensated by the many who don't.</p>
<p><strong>Exam Tip:</strong> Only pure risks are insurable. Speculative risks are NOT insurable.</p>`
      },
      {
        name: "Principles of Insurance",
        subtopics: ["Utmost Good Faith", "Insurable Interest", "Indemnity", "Proximate Cause", "Subrogation"],
        duration: "2.5 hrs",
        notes: `<h3>Principles of Insurance</h3>
<h4>1. Utmost Good Faith (Uberrimae Fidei)</h4>
<p>Both parties must disclose all material facts relevant to the insurance contract. Failure to disclose (non-disclosure) or misrepresentation makes the contract voidable.</p>
<p><strong>Example:</strong> If you don't disclose a pre-existing medical condition when buying life insurance, the insurer can void the policy.</p>
<h4>2. Insurable Interest</h4>
<p>The insured must have a financial interest in the subject matter — meaning they would suffer financially if the insured event occurs. You cannot insure what you don't own or have no stake in.</p>
<p><strong>Example:</strong> You can insure your own car but not your neighbor's car (unless you're a creditor).</p>
<h4>3. Indemnity</h4>
<p>The insured should be restored to the same financial position as before the loss — no profit from insurance. Applies to all non-life (general) insurance.</p>
<h4>4. Proximate Cause</h4>
<p>The insurer only pays if the loss is caused by an insured peril. The proximate cause = the dominant, direct, effective cause of the loss.</p>
<h4>5. Subrogation & Contribution</h4>
<p><strong>Subrogation:</strong> After paying a claim, the insurer acquires the insured's rights against third parties responsible for the loss.<br/><strong>Contribution:</strong> If a risk is insured with multiple insurers, each contributes proportionally to the claim.</p>
<p><strong>Exam Tip:</strong> Life insurance does NOT follow indemnity (you can't value a life). Life insurance is a valued policy.</p>`
      },
      {
        name: "Nigerian Insurance Market & Claims",
        subtopics: ["NAICOM", "Classes of Insurance", "Re-Insurance", "Claims Process"],
        duration: "2 hrs",
        notes: `<h3>Nigerian Insurance Market & Claims</h3>
<h4>Structure of Nigerian Insurance Market</h4>
<p><strong>NAICOM</strong> (National Insurance Commission): The regulatory body for insurance in Nigeria. Ensures solvency, fair practices, and development of the industry.</p>
<h4>Classes of Insurance</h4>
<ul><li><strong>Life Insurance:</strong> Whole life, term life, endowment, annuities</li><li><strong>Non-Life (General) Insurance:</strong> Fire, motor, marine, aviation, engineering, liability</li><li><strong>Compulsory Insurance in Nigeria:</strong> Third-party motor insurance, buildings insurance (Public Buildings Act), group life for employees</li></ul>
<h4>Re-Insurance</h4>
<p>Insurance for insurers. When a risk is too large for one insurer, they transfer part of it to a re-insurer (e.g., Munich Re, Swiss Re). Nigeria Re is the local reinsurer.</p>
<h4>Claims Management</h4>
<p>Steps: Notification → Investigation → Assessment → Settlement (cash or repair or replacement). The insurer has the right to inspect damaged property and can appoint a loss adjuster.</p>
<p><strong>Agency in Insurance:</strong> Insurance agents represent the insurer; insurance brokers represent the insured. Brokers have fiduciary duty to the client.</p>
<p><strong>Exam Tip:</strong> Third-party motor insurance is the MINIMUM compulsory insurance for all vehicles in Nigeria.</p>`
      },
    ]
  },
  {
    code: "MAT110", title: "Basic Mathematics", units: 2,
    icon: "🧮", color: "#0f2d6e",
    description: "Foundational mathematics covering algebra, calculus, matrices, and financial mathematics for business applications.",
    topics: [
      {
        name: "Symbolic Logic, Algebra & Indices",
        subtopics: ["Symbolic Logic", "Algebraic Equations", "Indices & Logarithms"],
        duration: "2.5 hrs",
        notes: `<h3>Symbolic Logic, Algebra & Indices</h3>
<h4>Symbolic Logic</h4>
<p>Uses symbols to represent logical statements. Key connectives: AND (∧), OR (∨), NOT (¬), IMPLIES (→), IFF (↔).</p>
<p>Truth tables show all possible combinations of truth values.</p>
<h4>Algebraic Equations & Inequalities</h4>
<p>Linear: ax + b = 0 → x = −b/a | Quadratic: ax² + bx + c = 0 → x = (−b ± √(b²−4ac)) / 2a</p>
<p>Simultaneous equations: solved by substitution or elimination method.</p>
<h4>Indices</h4>
<ul><li>aᵐ × aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐⁿ | a⁰ = 1 | a⁻¹ = 1/a</li></ul>
<h4>Logarithms</h4>
<p>log_a(b) = c means aᶜ = b. Log rules: log(mn) = log m + log n | log(m/n) = log m − log n | log mⁿ = n log m</p>
<p><strong>Exam Tip:</strong> Change of base: log_a(b) = log(b)/log(a). Always check if log is base 10 (log) or base e (ln).</p>`
      },
      {
        name: "Commercial Arithmetic, Annuities & Investment",
        subtopics: ["Simple & Compound Interest", "Annuities", "Investment Appraisal"],
        duration: "2.5 hrs",
        notes: `<h3>Commercial Arithmetic, Annuities & Investment</h3>
<h4>Simple Interest</h4>
<p>SI = PRT/100, where P = Principal, R = Rate %, T = Time (years). Amount = P + SI.</p>
<h4>Compound Interest</h4>
<p>A = P(1 + r/n)^(nt), where r = annual rate, n = compounding frequency, t = years.</p>
<h4>Annuities</h4>
<p>An annuity is a series of equal payments at regular intervals.</p>
<ul><li><strong>Ordinary Annuity:</strong> Payments at END of each period</li><li><strong>Annuity Due:</strong> Payments at BEGINNING of each period</li></ul>
<p>PV of ordinary annuity = PMT × [1 − (1+r)^−n] / r</p>
<h4>Investment Appraisal</h4>
<ul><li><strong>Net Present Value (NPV):</strong> PV of cash inflows − Initial investment. Accept if NPV > 0.</li><li><strong>Internal Rate of Return (IRR):</strong> Rate at which NPV = 0. Accept if IRR > cost of capital.</li><li><strong>Payback Period:</strong> Time to recover initial investment.</li></ul>
<p><strong>Exam Tip:</strong> NPV is the most reliable investment appraisal method. IRR can give misleading results for mutually exclusive projects.</p>`
      },
      {
        name: "Calculus: Differentiation & Integration",
        subtopics: ["Derivatives", "Marginal Analysis", "Integration", "Definite Integrals"],
        duration: "3 hrs",
        notes: `<h3>Calculus: Differentiation & Integration</h3>
<h4>Differentiation</h4>
<p>The derivative of f(x) = dy/dx = rate of change. Rules:</p>
<ul><li>Power Rule: d/dx(xⁿ) = nxⁿ⁻¹</li><li>Product Rule: d/dx(uv) = u'v + uv'</li><li>Chain Rule: d/dx[f(g(x))] = f'(g(x)) × g'(x)</li><li>Quotient Rule: d/dx(u/v) = (u'v − uv') / v²</li></ul>
<h4>Marginal Analysis</h4>
<p><strong>Marginal Cost (MC) = dTC/dQ</strong> — cost of producing one more unit</p>
<p><strong>Marginal Revenue (MR) = dTR/dQ</strong> — revenue from selling one more unit</p>
<p><strong>Profit Maximization: MR = MC</strong> (set MR = MC and solve for Q)</p>
<h4>Integration</h4>
<p>The reverse of differentiation. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (C = constant of integration)</p>
<h4>Definite Integrals</h4>
<p>∫[a to b] f(x)dx = F(b) − F(a). Represents the area under a curve between a and b.</p>
<p><strong>Exam Tip:</strong> For profit maximization in economics, always use MR = MC. Second-order condition: d²π/dQ² < 0 confirms maximum.</p>`
      },
    ]
  },
  {
    code: "MTE114", title: "Principles of Project Management", units: 2,
    icon: "📋", color: "#1a4faa",
    description: "Concepts, tools, lifecycle, and methodologies of project management in organizational settings.",
    topics: [
      {
        name: "Concept of Project Management",
        subtopics: ["What is a Project?", "Project vs Operations", "Project Constraints"],
        duration: "1.5 hrs",
        notes: `<h3>Concept of Project Management</h3>
<p><strong>Definition:</strong> A project is a temporary endeavor undertaken to create a unique product, service, or result. Project Management is the application of knowledge, skills, tools, and techniques to project activities to meet project requirements.</p>
<h4>Key Characteristics of a Project</h4>
<ul><li>Temporary (definite start and end)</li><li>Unique deliverable</li><li>Progressive elaboration (developed in stages)</li><li>Defined scope, cost, and schedule</li></ul>
<h4>The Triple Constraint (Iron Triangle)</h4>
<p>Every project is constrained by three factors: <strong>Scope, Time, and Cost</strong>. Changing one affects the others. Quality is at the center.</p>
<h4>Project vs Operations</h4>
<ul><li>Project: Temporary, unique, one-time</li><li>Operations: Ongoing, repetitive, continuous</li></ul>
<p><strong>Exam Tip:</strong> A project ends when its objectives are achieved or it is terminated. Operations are ongoing business activities.</p>`
      },
      {
        name: "Project Lifecycle, Tools & Methodologies",
        subtopics: ["Project Lifecycle Phases", "Project Management Tools", "Traditional vs Agile"],
        duration: "2 hrs",
        notes: `<h3>Project Lifecycle, Tools & Methodologies</h3>
<h4>Project Lifecycle Phases</h4>
<ol><li><strong>Initiation:</strong> Define the project (charter, stakeholders)</li><li><strong>Planning:</strong> Create the project management plan (scope, schedule, budget, risk)</li><li><strong>Execution:</strong> Carry out the work defined in the plan</li><li><strong>Monitoring & Controlling:</strong> Track progress, manage changes</li><li><strong>Closure:</strong> Formally close the project, document lessons learned</li></ol>
<h4>Project Management Tools</h4>
<ul><li><strong>Gantt Chart:</strong> Bar chart showing project schedule</li><li><strong>PERT (Program Evaluation and Review Technique):</strong> Network diagram showing task dependencies</li><li><strong>CPM (Critical Path Method):</strong> Identifies the longest path of dependent tasks — this determines project duration</li><li><strong>WBS (Work Breakdown Structure):</strong> Hierarchical decomposition of project scope</li></ul>
<h4>Traditional vs Agile PM</h4>
<p><strong>Waterfall (Traditional):</strong> Sequential, plan-driven. Good for well-defined projects.</p>
<p><strong>Agile:</strong> Iterative, flexible, customer-focused. Good for changing requirements (e.g., software development).</p>
<p><strong>Scrum:</strong> Agile framework with sprints (2-4 week cycles), daily standups, product backlog.</p>
<p><strong>Exam Tip:</strong> The Critical Path = longest sequence of dependent tasks. Any delay in critical path activities delays the whole project.</p>`
      },
    ]
  },
  {
    code: "PAD106", title: "Introduction to Public Administration", units: 2,
    icon: "⚖️", color: "#0f2d6e",
    description: "Foundations of public administration, its theories, scope, relationship to politics, and civil service structures.",
    topics: [
      {
        name: "Concept, History & Scope of Public Administration",
        subtopics: ["Definition", "Historical Development", "Scope & Reasons for Study"],
        duration: "2 hrs",
        notes: `<h3>Concept, History & Scope of Public Administration</h3>
<p><strong>Definition:</strong> Public Administration is the implementation of government policy and the management of public affairs. It encompasses the organization, direction, coordination, and control of government activities.</p>
<h4>Key Definitions</h4>
<ul><li><strong>Woodrow Wilson:</strong> "Public Administration is the detailed and systematic execution of public law."</li><li><strong>L.D. White:</strong> "The art and science of management as applied to the affairs of state."</li></ul>
<h4>Historical Development</h4>
<ul><li>Ancient empires (Egypt, Rome, China) had administrative systems</li><li>Wilson's 1887 essay: "The Study of Administration" — separated politics from administration</li><li>Max Weber's Bureaucracy Model (20th century)</li><li>New Public Management (NPM) — 1980s: market-oriented, efficiency-focused</li><li>New Public Governance (NPG) — collaborative, network-based</li></ul>
<h4>Scope of Public Administration</h4>
<p>POSDCORB (Gulick & Urwick): Planning, Organizing, Staffing, Directing, Co-ordinating, Reporting, Budgeting.</p>
<p><strong>Exam Tip:</strong> Wilson's politics-administration dichotomy: politics = policy making; administration = policy implementation. Now considered oversimplified.</p>`
      },
      {
        name: "Theories, Civil Service & Leadership",
        subtopics: ["Theories in PA", "Politics-Admin Dichotomy", "Civil Service", "Leadership in PA"],
        duration: "2 hrs",
        notes: `<h3>Theories, Civil Service & Leadership</h3>
<h4>Theories in Public Administration</h4>
<ul><li><strong>Classical Theory:</strong> Weber's bureaucracy — hierarchy, rules, impersonality</li><li><strong>Human Relations Theory:</strong> Mayo — social factors, motivation</li><li><strong>Systems Theory:</strong> PA as an open system interacting with environment</li><li><strong>New Public Management:</strong> Borrow private sector efficiency into public sector</li><li><strong>Ecology of PA:</strong> Riggs — PA shaped by its social, cultural, economic environment</li></ul>
<h4>Civil Service / Public Service</h4>
<p>Career bureaucracy of government. In Nigeria, the Federal Civil Service Commission manages federal civil servants. Characteristics: permanence, neutrality, anonymity, merit, security of tenure.</p>
<h4>Administrative Discretion</h4>
<p>The authority of public administrators to make decisions within a framework of law. Must be exercised within legal limits and be subject to judicial review.</p>
<h4>Public vs Private Administration</h4>
<ul><li>Public: accountable to legislature/public, driven by public interest, less flexibility</li><li>Private: accountable to shareholders, driven by profit, more flexibility</li></ul>
<p><strong>Exam Tip:</strong> Nigerian civil service problems: politicization, corruption, poor remuneration, lack of accountability. Know reform efforts (Dotun Phillips 1988, Allison Ayida 1994).</p>`
      },
    ]
  },
];

// ── MCQ BANK ──────────────────────────────────────────────────
const MCQ_BANK = {
  "ACC102": [
    { q: "Which of the following best describes 'closing inventory' in accounting?", options: ["Cash balance at year-end", "Unsold goods valued at the end of an accounting period", "Total sales revenue for the year", "Outstanding creditors at year-end"], ans: 1 },
    { q: "Under IAS 2, inventory should be valued at:", options: ["Cost only", "Net Realizable Value (NRV) only", "The lower of cost or NRV", "The higher of cost or NRV"], ans: 2 },
    { q: "An accrual is best described as:", options: ["An expense paid in advance", "A revenue received in advance", "An expense incurred but not yet paid", "A liability fully settled"], ans: 2 },
    { q: "The formula for Cost of Goods Sold is:", options: ["Opening inventory + Purchases + Closing inventory", "Opening inventory − Purchases + Closing inventory", "Opening inventory + Purchases − Closing inventory", "Closing inventory − Purchases + Opening inventory"], ans: 2 },
    { q: "A provision for bad debts is created to comply with which accounting concept?", options: ["Accruals concept", "Consistency concept", "Prudence (conservatism) concept", "Going concern concept"], ans: 2 },
    { q: "In a manufacturing account, 'Prime Cost' equals:", options: ["Raw materials + Factory overhead", "Direct materials + Direct labour + Direct expenses", "Total factory cost − WIP", "Cost of production + Closing WIP"], ans: 1 },
    { q: "When a fixed asset is disposed of, profit on disposal arises when:", options: ["Accumulated depreciation exceeds cost", "Proceeds exceed the net book value", "Net book value exceeds proceeds", "Cost exceeds accumulated depreciation"], ans: 1 },
    { q: "In non-profit organizations, excess of income over expenditure is called:", options: ["Profit", "Surplus", "Revenue", "Net income"], ans: 1 },
    { q: "The straight-line method of depreciation results in:", options: ["Decreasing charges each year", "Increasing charges each year", "Equal annual depreciation charges", "Random depreciation charges"], ans: 2 },
    { q: "Goodwill in a business acquisition is calculated as:", options: ["Purchase price + Net assets", "Net assets − Purchase price", "Purchase price − Fair value of net assets", "Fair value of assets only"], ans: 2 },
    { q: "Which financial statement shows a business's financial position at a specific date?", options: ["Income Statement", "Cash Flow Statement", "Statement of Financial Position", "Statement of Changes in Equity"], ans: 2 },
    { q: "The reducing balance method of depreciation:", options: ["Gives equal annual charges", "Gives higher charges in earlier years", "Gives higher charges in later years", "Is based on actual usage"], ans: 1 },
    { q: "Prepayments represent:", options: ["Liabilities for future payments", "Current assets representing future benefits", "Current liabilities", "Non-current assets"], ans: 1 },
    { q: "In a manufacturing account, Work-in-Progress (WIP) refers to:", options: ["Finished goods unsold", "Partially completed goods", "Raw materials purchased", "Factory overhead"], ans: 1 },
    { q: "The accounting equation is:", options: ["Assets = Revenue − Expenses", "Assets = Liabilities − Equity", "Assets = Liabilities + Equity", "Assets + Liabilities = Equity"], ans: 2 },
    { q: "When creating a provision for bad debts, the double entry is:", options: ["Dr Debtors, Cr Provision", "Dr Provision, Cr Bad Debt Expense", "Dr Bad Debt Expense, Cr Provision for Doubtful Debts", "Dr Bank, Cr Provision"], ans: 2 },
    { q: "Which of the following is NOT a financial statement?", options: ["Income Statement", "Cash Flow Statement", "Trial Balance", "Balance Sheet"], ans: 2 },
    { q: "The realization account is used when:", options: ["Depreciation is calculated", "A business is sold or dissolved", "Inventory is counted", "Bad debts are written off"], ans: 1 },
    { q: "Subscriptions received in advance by a club are treated as:", options: ["Income in the current year", "An asset", "A liability (deferred income)", "Capital"], ans: 2 },
    { q: "The difference between a specific and general provision for bad debts is:", options: ["Specific is for all debtors; general is for one debtor", "Specific is for known doubtful debtors; general is a percentage of all debtors", "They are the same thing", "General is always higher than specific"], ans: 1 },
    { q: "An entity bought machinery for ₦500,000 with a residual value of ₦50,000 and useful life of 5 years. Annual straight-line depreciation is:", options: ["₦100,000", "₦90,000", "₦110,000", "₦50,000"], ans: 1 },
    { q: "In the income and expenditure account of an NPO, the term 'deficit' means:", options: ["Income exceeds expenditure", "Expenditure exceeds income", "Assets exceed liabilities", "Members subscriptions collected"], ans: 1 },
    { q: "Factory overheads in a manufacturing account include all EXCEPT:", options: ["Factory rent", "Machine depreciation", "Direct material cost", "Factory electricity"], ans: 2 },
    { q: "Which principle requires that expenses are matched to the revenues they help generate?", options: ["Prudence concept", "Entity concept", "Matching (accruals) concept", "Going concern concept"], ans: 2 },
    { q: "A business has opening inventory ₦80,000, purchases ₦400,000, and COGS ₦350,000. Closing inventory is:", options: ["₦130,000", "₦120,000", "₦430,000", "₦270,000"], ans: 0 },
    { q: "Profit on disposal of a fixed asset is recorded in the:", options: ["Balance Sheet", "Manufacturing Account", "Income Statement", "Statement of Cash Flows"], ans: 2 },
    { q: "The Receipts and Payments Account of an NPO is:", options: ["An accrual-based account", "A summary of cash transactions", "Part of the balance sheet", "The equivalent of a manufacturing account"], ans: 1 },
    { q: "Which depreciation method is based on actual output or usage of an asset?", options: ["Straight-line method", "Reducing balance method", "Sum of years digits method", "Units of production method"], ans: 3 },
    { q: "Accumulated fund in an NPO is equivalent to:", options: ["Share capital in a company", "Profit in a company", "Cash and bank balance", "Trade receivables"], ans: 0 },
    { q: "When a provision for bad debts is reduced, the accounting treatment is:", options: ["Dr Bad Debt Expense, Cr Provision", "Dr Provision for Doubtful Debts, Cr Bad Debt Expense (income)", "Dr Cash, Cr Provision", "Dr Equity, Cr Provision"], ans: 1 },
    { q: "A company sold machinery (cost ₦200,000, accumulated depreciation ₦120,000) for ₦70,000. The result is:", options: ["Profit of ₦10,000", "Loss of ₦10,000", "Profit of ₦70,000", "Loss of ₦50,000"], ans: 1 },
    { q: "Sales of business accounting requires recognition of goodwill because:", options: ["The business has more liabilities than assets", "The purchase price exceeds the fair value of net identifiable assets", "The seller made a loss", "There are unrecorded liabilities"], ans: 1 },
    { q: "Which of the following represents a leakage in the circular flow of income?", options: ["Government spending", "Investment", "Exports", "Taxation"], ans: 3 },
    { q: "In preparing a manufacturing account, closing WIP is:", options: ["Added to prime cost", "Deducted from factory cost", "Added to factory cost", "Ignored"], ans: 1 },
    { q: "The consistency concept requires that:", options: ["All businesses use the same accounting method", "A business uses the same accounting method from period to period", "Financial statements are prepared consistently with tax returns", "Revenue is recognized consistently with expenses"], ans: 1 },
  ],
  "ECO102": [
    { q: "GDP is best defined as:", options: ["Total value of exports minus imports", "Total value of goods and services produced within a country in a year", "Total income of residents of a country", "Total government expenditure in a year"], ans: 1 },
    { q: "The Marginal Propensity to Consume (MPC) measures:", options: ["The percentage of income saved", "The fraction of additional income spent on consumption", "Total consumption divided by total income", "Change in income divided by change in savings"], ans: 1 },
    { q: "If MPS = 0.25, the Keynesian multiplier is:", options: ["0.25", "2.5", "4", "10"], ans: 2 },
    { q: "Demand-pull inflation is caused by:", options: ["Rising production costs", "Excess demand in the economy", "A fall in aggregate supply", "A decrease in money supply"], ans: 1 },
    { q: "The Phillips Curve shows the relationship between:", options: ["GDP and inflation", "Inflation and unemployment", "Interest rates and investment", "Money supply and price level"], ans: 1 },
    { q: "Which of the following is a tool of monetary policy?", options: ["Government expenditure", "Taxation", "Open Market Operations", "Import duties"], ans: 2 },
    { q: "In Nigeria, the monetary policy authority is:", options: ["Federal Ministry of Finance", "Securities and Exchange Commission", "Central Bank of Nigeria (CBN)", "National Bureau of Statistics"], ans: 2 },
    { q: "The circular flow of income shows that in equilibrium:", options: ["Total savings equals total investment", "Injections equal leakages", "GDP equals total consumption", "Government spending equals taxation"], ans: 1 },
    { q: "Stagflation refers to:", options: ["High growth with low inflation", "High unemployment with low prices", "High inflation combined with high unemployment", "Deflation with high employment"], ans: 2 },
    { q: "Keynes's precautionary motive for holding money refers to:", options: ["Holding money to invest in stocks", "Holding money for speculative purposes", "Holding cash for unexpected emergencies", "Holding money to buy goods daily"], ans: 2 },
    { q: "GNP differs from GDP in that GNP:", options: ["Excludes government spending", "Adds net income earned from abroad", "Excludes exports", "Is measured in real terms"], ans: 1 },
    { q: "An expansionary fiscal policy involves:", options: ["Increasing taxes and reducing spending", "Reducing taxes and increasing government spending", "Reducing money supply", "Increasing interest rates"], ans: 1 },
    { q: "The consumption function C = 500 + 0.8Y shows that when Y = 1000, C equals:", options: ["1300", "800", "1500", "1800"], ans: 0 },
    { q: "Cost-push inflation is characterized by:", options: ["Excess demand pulling up prices", "Rising production costs pushing up prices", "Increase in money supply", "Reduction in interest rates"], ans: 1 },
    { q: "Which method of measuring national income sums all value added across industries?", options: ["Income method", "Output (product) method", "Expenditure method", "Capital method"], ans: 1 },
  ],
  "ACC108": [
    { q: "Money is PRIMARILY defined as:", options: ["Gold and silver coins", "Anything generally accepted as a medium of exchange", "Government-issued paper notes only", "Bank deposits only"], ans: 1 },
    { q: "The barter system was replaced by money because of:", options: ["Government regulation", "The problem of double coincidence of wants", "Lack of gold", "International trade expansion"], ans: 1 },
    { q: "Which is NOT a characteristic of good money?", options: ["Durability", "Portability", "Perishability", "Divisibility"], ans: 2 },
    { q: "M2 money supply includes all EXCEPT:", options: ["Currency in circulation", "Demand deposits", "Large institutional money market funds", "Savings deposits"], ans: 2 },
    { q: "Fisher's Equation of Exchange is:", options: ["MV = PT", "MV = PY", "MS = MD", "P = MV/T"], ans: 0 },
    { q: "If the reserve ratio is 10%, the money multiplier is:", options: ["0.1", "10", "100", "1"], ans: 1 },
    { q: "The CBN's Cashless Policy aims primarily to:", options: ["Eliminate all forms of cash transactions", "Reduce cash transactions and promote electronic payments", "Increase government revenue from banking", "Reduce commercial bank profits"], ans: 1 },
    { q: "Demand for money according to Keynes has three motives. Which is NOT one of them?", options: ["Transactions motive", "Precautionary motive", "Speculative motive", "Investment motive"], ans: 3 },
    { q: "Credit creation by commercial banks is limited by:", options: ["Cash reserve ratio only", "The size of the bank's building", "Reserve ratio, liquidity ratio, and public confidence", "Number of branches"], ans: 2 },
    { q: "The eNaira is Nigeria's:", options: ["A new physical currency", "Central Bank Digital Currency (CBDC)", "Commercial bank mobile money", "Cryptocurrency traded on exchange"], ans: 1 },
  ],
  "INS104": [
    { q: "Which type of risk is insurable?", options: ["Speculative risk", "Pure risk", "Entrepreneurial risk", "Investment risk"], ans: 1 },
    { q: "The principle of Utmost Good Faith means:", options: ["The insurer must be honest about premium rates", "Both parties must disclose all material facts", "The insured must pay premium on time", "The insurer must process all claims quickly"], ans: 1 },
    { q: "Insurable interest means:", options: ["The insured has an interest in the subject matter taking place", "The insured has a financial stake in the subject matter", "The insurer is interested in taking on the risk", "The policyholder is interested in the premium rate"], ans: 1 },
    { q: "The principle of indemnity ensures that:", options: ["The insured cannot profit from an insurance claim", "The insurer makes a profit on every policy", "Both insurer and insured benefit equally", "Life insurance pays exact death benefit"], ans: 0 },
    { q: "Subrogation allows the insurer to:", options: ["Cancel a policy without notice", "Recover money from third parties responsible for the loss", "Increase premiums after a claim", "Refuse payment for multiple claims"], ans: 1 },
    { q: "The regulatory body for insurance in Nigeria is:", options: ["CBN", "SEC", "NAICOM", "NDIC"], ans: 2 },
    { q: "Reinsurance is best described as:", options: ["Insurance sold to retail customers", "Insurance purchased by an insurer from another insurer", "A type of life insurance", "Government-backed insurance scheme"], ans: 1 },
    { q: "The proximate cause in insurance refers to:", options: ["The most recent cause of loss", "The dominant, direct cause of loss", "Any contributing factor to loss", "The cause stated in the policy schedule"], ans: 1 },
    { q: "Which insurance is COMPULSORY for all vehicle owners in Nigeria?", options: ["Comprehensive motor insurance", "Third-party motor insurance", "Fire and special perils", "Marine cargo insurance"], ans: 1 },
    { q: "A loss adjuster is appointed by:", options: ["The insured to assess premium", "The government to regulate claims", "The insurer to assess and value a claim", "The broker to handle policy renewals"], ans: 2 },
  ],
  "BUA102": [
    { q: "Corporate Social Responsibility (CSR) is best described as:", options: ["A legal obligation to pay taxes", "A business's voluntary commitment to benefit stakeholders beyond profit", "Government regulation of business activities", "Charitable donations mandated by law"], ans: 1 },
    { q: "Milton Friedman argued that a business's primary social responsibility is to:", options: ["Protect the environment", "Increase profits for shareholders", "Create employment", "Support education"], ans: 1 },
    { q: "Which of the following is a tariff barrier to international trade?", options: ["Import quota", "Product standards requirement", "Import duty on foreign goods", "Trade embargo"], ans: 2 },
    { q: "Globalization refers to:", options: ["A country's economic independence", "Increasing integration of world economies", "Government control of international trade", "Restriction of foreign investment"], ans: 1 },
    { q: "A major cause of business failure in Nigeria is:", options: ["Excess capital", "Poor infrastructure and unstable government policies", "Too many qualified staff", "Low consumer demand globally"], ans: 1 },
    { q: "E-commerce refers to:", options: ["Electronic banking only", "Buying and selling goods and services over the internet", "Government electronic procurement", "Broadcasting business news electronically"], ans: 1 },
    { q: "Foreign Direct Investment (FDI) occurs when:", options: ["A government buys foreign currency", "A company invests in a physical business in another country", "Stocks are purchased on a foreign exchange", "A country lends money to another government"], ans: 1 },
    { q: "The role of government as a 'stabilizer' in business means:", options: ["Regulating business conduct through laws", "Using economic policy to maintain stable conditions", "Providing infrastructure", "Employing workers directly"], ans: 1 },
    { q: "Ethical behavior in business includes:", options: ["Price fixing with competitors", "False advertising", "Transparency and honesty in transactions", "Bribing government officials"], ans: 2 },
    { q: "Which is NOT a barrier to international trade?", options: ["Import tariffs", "Cultural differences", "Comparative advantage", "Trade embargoes"], ans: 2 },
  ],
};

// ── SAMPLE AI RESPONSES ──────────────────────────────────────
const AI_RESPONSES = {
  default: "I'm your AI study assistant for The Learning Arena! Ask me anything about Accounting, Taxation, Economics, or any of your courses. I can explain concepts, create flashcards, or help you prepare for exams.",
  keywords: {
    "depreciation": "Great question! Depreciation is the systematic allocation of an asset's cost over its useful life. There are three main methods:\n\n1️⃣ **Straight-Line Method**: (Cost − Residual Value) ÷ Useful Life = Equal annual charge\n2️⃣ **Reducing Balance**: Fixed % applied to book value — higher charges early\n3️⃣ **Units of Production**: Based on actual usage\n\n💡 Exam Tip: The reducing balance method better matches the pattern of benefit consumption for vehicles and technology. Always check which method the examiner specifies!",
    "inflation": "Inflation is a persistent rise in the general price level. There are two main types:\n\n📈 **Demand-Pull Inflation**: Too much money chasing too few goods (aggregate demand > aggregate supply)\n\n🏭 **Cost-Push Inflation**: Rising production costs (wages, raw materials) pushed into prices\n\n🇳🇬 **In Nigeria's context**: Inflation has been driven by fuel subsidy removal, naira devaluation, and food supply disruptions. The CBN uses Monetary Policy Rate (MPR) to combat inflation.\n\n💡 Exam Tip: Stagflation = high inflation + high unemployment. This breaks the Phillips Curve trade-off!",
    "goodwill": "Goodwill is an intangible asset representing the excess of the purchase price of a business over the fair value of its net identifiable assets.\n\n**Formula**: Goodwill = Purchase Price − (Assets − Liabilities)\n\n**Types**: Purchased Goodwill (can be recognized) vs Internally Generated Goodwill (cannot be recognized under IFRS)\n\n**Why does goodwill exist?** Reputation, brand loyalty, customer relationships, skilled workforce, strategic location.\n\n💡 Exam Tip: Under IFRS 3, goodwill is NOT amortized but tested annually for impairment. Under older GAAP, it was amortized over its useful life.",
    "insurance": "Insurance is a contract (policy) where an insurer agrees to compensate the insured for specified losses in exchange for premium payments.\n\n**Key Principles** (use the acronym **UIIPS**):\n✅ Utmost Good Faith — disclose all material facts\n✅ Insurable Interest — financial stake in subject matter\n✅ Indemnity — no profit from a claim\n✅ Proximate Cause — direct cause of loss must be insured peril\n✅ Subrogation — insurer steps into insured's shoes vs third parties\n\n💡 Exam Tip: Life insurance does NOT follow indemnity (you can't put a price on life). Life insurance is a valued policy!",
    "macroeconomics": "Macroeconomics studies the economy as a whole. Key concepts:\n\n🔑 **GDP = C + I + G + (X − M)** (Expenditure method)\n🔑 **Multiplier = 1/MPS** — how government spending ripples through the economy\n🔑 **Fiscal Policy** — government taxation and spending\n🔑 **Monetary Policy** — CBN controls money supply and interest rates\n\n**Key Macroeconomic Goals**: Price stability, full employment, economic growth, balance of payments equilibrium\n\n💡 Exam Tip: Know the difference between real GDP (adjusted for inflation) and nominal GDP (at current prices).",
    "circular flow": "The Circular Flow Model shows how money circulates between households and firms:\n\n**Households** → provide factors (land, labor, capital) → receive factor payments (rent, wages, interest) → spend on goods → **Firms** → produce goods → pay households\n\n**Injections** (add to flow): Investment (I), Government Spending (G), Exports (X)\n**Leakages** (withdraw from flow): Savings (S), Taxation (T), Imports (M)\n\n**Equilibrium**: I + G + X = S + T + M\n\n💡 Exam Tip: If injections > leakages, national income rises. If leakages > injections, income falls.",
    "risk": "In insurance and business, risk has specific meanings:\n\n**Pure Risk**: Only loss or no loss possible → INSURABLE (fire, theft, death)\n**Speculative Risk**: Possibility of gain OR loss → NOT insurable (investments, gambling)\n\n**Risk Management Strategies**:\n1. **Avoidance** — don't engage in risky activity\n2. **Reduction** — minimize likelihood/impact (fire alarms)\n3. **Transfer** — buy insurance, use contracts\n4. **Retention** — self-insure (accept the risk)\n\n💡 Exam Tip: 'Insurable risk' must be: measurable, financially quantifiable, pure (not speculative), and not catastrophic for the insurer.",
  }
};

// ── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [quizState, setQuizState] = useState(null);
  const [aiMessages, setAiMessages] = useState([{ role: "ai", text: AI_RESPONSES.default }]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "", course: "" });
  const [courseProgress, setCourseProgress] = useState(() => {
    const init = {};
    COURSES.forEach(c => { init[c.code] = Math.floor(Math.random() * 30); });
    return init;
  });
  const [quizHistory, setQuizHistory] = useState([]);
  const [expandedTopics, setExpandedTopics] = useState({});
  const [notesCourse, setNotesCourse] = useState(null);
  const [notesTopic, setNotesTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [notification, setNotification] = useState(null);
  const aiEndRef = useRef(null);

  const dm = darkMode;
  const bg = dm ? C.dark : C.white;
  const cardBg = dm ? C.darkCard : C.white;
  const textPrimary = dm ? "#f8fafc" : C.dark;
  const textSecondary = dm ? "#94a3b8" : C.gray;
  const borderColor = dm ? "#334155" : "#e2e8f0";

  useEffect(() => { aiEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [aiMessages]);

  const showNotification = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAuth = () => {
    if (authMode === "signup") {
      if (!authForm.name || !authForm.email || !authForm.password) { showNotification("Please fill all fields", "error"); return; }
      setUser({ name: authForm.name, email: authForm.email, matric: "LA/2025/" + Math.floor(1000 + Math.random() * 9000), level: "100 Level", dept: "Accounting & Taxation", year: "2025/2026" });
      showNotification("Welcome to The Learning Arena, " + authForm.name + "!");
    } else {
      if (!authForm.email || !authForm.password) { showNotification("Please fill all fields", "error"); return; }
      setUser({ name: "Student User", email: authForm.email, matric: "LA/2025/2001", level: "100 Level", dept: "Accounting & Taxation", year: "2025/2026" });
      showNotification("Welcome back!");
    }
    setPage("dashboard");
  };

  const sendAiMessage = async () => {
    if (!aiInput.trim()) return;
    const userMsg = aiInput.trim();
    setAiInput("");
    setAiMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setAiLoading(true);

    // Check local keywords first for instant response
    const lowerMsg = userMsg.toLowerCase();
    let localResponse = null;
    for (const [key, val] of Object.entries(AI_RESPONSES.keywords)) {
      if (lowerMsg.includes(key)) { localResponse = val; break; }
    }

    if (localResponse) {
      setTimeout(() => {
        setAiMessages(prev => [...prev, { role: "ai", text: localResponse }]);
        setAiLoading(false);
      }, 800);
      return;
    }

    // Call Anthropic API
    try {
      const systemPrompt = `You are an expert academic tutor for The Learning Arena, a university LMS designed specifically for Accounting & Taxation students (100 Level, 2025/2026 academic year) in Nigeria. You help students understand complex topics across these courses: ACC102 (Financial Accounting II), ACC108 (Nigerian Financial Landscape), BUA102 (Introduction to Business II), BUS102 (Organisation Theory), ECO102 (Principles of Economics II), EHR102 (Employment Relations), GNS104 (Yoruba Language & Culture), GNS112 (Nigerian Peoples & Culture), INS104 (Insurance), MAT110 (Basic Mathematics), MTE114 (Project Management), PAD106 (Public Administration). 
      
      Provide clear, structured, exam-focused explanations. Use Nigerian examples where relevant. Include exam tips. Format your response with emojis for visual clarity. Keep responses concise but comprehensive. Always end with a practical exam tip or study recommendation.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: [
            ...aiMessages.filter(m => m.role !== "ai" || aiMessages.indexOf(m) > aiMessages.length - 6).map(m => ({
              role: m.role === "ai" ? "assistant" : "user",
              content: m.text
            })),
            { role: "user", content: userMsg }
          ]
        })
      });
      const data = await response.json();
      const text = data.content?.map(i => i.text || "").join("") || "I'm having trouble connecting. Please try again.";
      setAiMessages(prev => [...prev, { role: "ai", text }]);
    } catch {
      setAiMessages(prev => [...prev, { role: "ai", text: "I'm having trouble connecting right now. Please check your connection and try again. In the meantime, you can browse the course notes section for detailed topic explanations!" }]);
    }
    setAiLoading(false);
  };

  const startQuiz = (courseCode, questionCount) => {
    const bank = MCQ_BANK[courseCode] || MCQ_BANK["ACC102"];
    const shuffled = [...bank].sort(() => Math.random() - 0.5).slice(0, Math.min(questionCount, bank.length));
    setQuizState({
      courseCode, questions: shuffled, current: 0, answers: [],
      timeLeft: questionCount === 35 ? 900 : questionCount === 20 ? 600 : 300,
      started: true, finished: false, mode: questionCount
    });
  };

  const markTopic = (code, topicIdx) => {
    setCourseProgress(prev => {
      const course = COURSES.find(c => c.code === code);
      if (!course) return prev;
      const total = course.topics.length;
      const newProg = Math.min(100, prev[code] + Math.round(100 / total));
      return { ...prev, [code]: newProg };
    });
    showNotification("Topic marked as complete! Progress updated ✓");
  };

  useEffect(() => {
    if (!quizState?.started || quizState?.finished) return;
    const timer = setInterval(() => {
      setQuizState(prev => {
        if (!prev || prev.finished) return prev;
        if (prev.timeLeft <= 1) { return { ...prev, timeLeft: 0, finished: true }; }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quizState?.started, quizState?.finished]);

  const answerQuiz = (idx) => {
    if (quizState.finished) return;
    const newAnswers = [...quizState.answers, idx];
    if (newAnswers.length >= quizState.questions.length) {
      const score = newAnswers.filter((a, i) => a === quizState.questions[i].ans).length;
      const pct = Math.round((score / quizState.questions.length) * 100);
      setQuizHistory(prev => [...prev, { course: quizState.courseCode, score, total: quizState.questions.length, pct, date: new Date().toLocaleDateString() }]);
      setQuizState({ ...quizState, answers: newAnswers, finished: true, score, pct });
    } else {
      setQuizState({ ...quizState, answers: newAnswers, current: quizState.current + 1 });
    }
  };

  const navItems = [
    { id: "home", label: "Home", icon: "🏠" },
    { id: "courses", label: "Courses", icon: "📚" },
    { id: "ai", label: "AI Learning", icon: "🤖" },
    { id: "notes", label: "Notes", icon: "📝" },
    { id: "mcq", label: "MCQs", icon: "✏️" },
    { id: "dashboard", label: "Dashboard", icon: "📊" },
  ];

  const s = {
    app: { minHeight: "100vh", background: bg, color: textPrimary, fontFamily: "'Segoe UI', 'Inter', sans-serif", transition: "all 0.3s ease" },
    navbar: { position: "sticky", top: 0, zIndex: 100, background: dm ? "rgba(15,45,110,0.97)" : "rgba(26,79,170,0.97)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${dm ? "#1e40af" : "#2d6ed6"}`, padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 },
    navBrand: { fontWeight: 800, fontSize: 20, color: C.lemon, letterSpacing: "-0.5px", cursor: "pointer" },
    navLinks: { display: "flex", gap: 4, alignItems: "center" },
    navLink: (active) => ({ padding: "8px 14px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14, color: active ? C.lemon : "rgba(255,255,255,0.85)", background: active ? "rgba(232,240,0,0.12)" : "transparent", border: "none", transition: "all 0.2s" }),
    hero: { minHeight: "90vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 24px", background: dm ? `linear-gradient(135deg, ${C.dark} 0%, ${C.blueDark} 60%, #0a1a3e 100%)` : `linear-gradient(135deg, ${C.blueDark} 0%, ${C.blue} 50%, ${C.blueLight} 100%)`, position: "relative", overflow: "hidden" },
    heroTitle: { fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, color: C.white, letterSpacing: "-2px", lineHeight: 1.1, marginBottom: 8 },
    heroSubtitle: { fontSize: "clamp(16px, 2.5vw, 22px)", color: C.lemon, fontWeight: 700, marginBottom: 16 },
    heroDesc: { fontSize: 17, color: "rgba(255,255,255,0.8)", maxWidth: 600, marginBottom: 40, lineHeight: 1.7 },
    ctaBtn: (primary) => ({ padding: "14px 32px", borderRadius: 50, fontWeight: 700, fontSize: 16, cursor: "pointer", border: "none", transition: "all 0.2s", background: primary ? C.lemon : "transparent", color: primary ? C.blueDark : C.white, border: primary ? "none" : `2px solid ${C.lemon}`, boxShadow: primary ? "0 4px 20px rgba(232,240,0,0.4)" : "none" }),
    section: { padding: "80px 24px", maxWidth: 1200, margin: "0 auto" },
    sectionTitle: { fontSize: 36, fontWeight: 800, color: textPrimary, marginBottom: 8, letterSpacing: "-1px" },
    sectionSubtitle: { fontSize: 17, color: textSecondary, marginBottom: 48 },
    courseCard: { background: cardBg, borderRadius: 16, padding: 24, border: `1px solid ${borderColor}`, transition: "all 0.3s", cursor: "pointer", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
    badge: (color) => ({ background: color + "22", color, padding: "4px 12px", borderRadius: 50, fontSize: 12, fontWeight: 700, display: "inline-block" }),
    progressBar: (pct, color) => ({ height: 8, borderRadius: 4, background: dm ? "#334155" : "#e2e8f0", overflow: "hidden", marginTop: 8 }),
    progressFill: (pct, color) => ({ height: "100%", width: pct + "%", background: `linear-gradient(90deg, ${color}, ${C.lemon})`, borderRadius: 4, transition: "width 0.5s ease" }),
    btn: (variant) => ({
      padding: variant === "sm" ? "8px 16px" : "12px 24px",
      borderRadius: 50,
      fontWeight: 700,
      fontSize: variant === "sm" ? 13 : 15,
      cursor: "pointer",
      border: "none",
      transition: "all 0.2s",
      background: variant === "outline" ? "transparent" : variant === "lemon" ? C.lemon : `linear-gradient(135deg, ${C.blue}, ${C.blueDark})`,
      color: variant === "outline" ? C.blue : variant === "lemon" ? C.blueDark : C.white,
      border: variant === "outline" ? `2px solid ${C.blue}` : "none",
    }),
    input: { width: "100%", padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${borderColor}`, background: dm ? "#1e293b" : C.white, color: textPrimary, fontSize: 15, outline: "none", boxSizing: "border-box" },
    card: { background: cardBg, borderRadius: 16, padding: 24, border: `1px solid ${borderColor}`, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" },
    stat: { background: cardBg, borderRadius: 16, padding: 24, border: `1px solid ${borderColor}`, textAlign: "center" },
    tag: { background: dm ? "#1e3a5f" : C.bluePale, color: C.blue, padding: "4px 10px", borderRadius: 6, fontSize: 12, fontWeight: 600 },
  };

  // ── QUIZ UI ──────────────────────────────────────────────────
  if (quizState?.started && !quizState.finished) {
    const q = quizState.questions[quizState.current];
    const mins = Math.floor(quizState.timeLeft / 60);
    const secs = quizState.timeLeft % 60;
    const progress = ((quizState.current) / quizState.questions.length) * 100;
    return (
      <div style={{ ...s.app, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: 24 }}>
        <div style={{ maxWidth: 700, width: "100%" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div>
              <span style={s.badge(C.blue)}>{quizState.courseCode}</span>
              <span style={{ ...s.badge(C.blue), marginLeft: 8 }}>Q {quizState.current + 1}/{quizState.questions.length}</span>
            </div>
            <div style={{ background: quizState.timeLeft < 60 ? "#fee2e2" : "#e8f0fd", color: quizState.timeLeft < 60 ? C.danger : C.blue, padding: "10px 20px", borderRadius: 50, fontWeight: 800, fontSize: 18 }}>
              ⏱ {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </div>
          </div>
          <div style={{ height: 6, borderRadius: 4, background: "#e2e8f0", marginBottom: 32 }}>
            <div style={{ height: "100%", width: progress + "%", background: `linear-gradient(90deg, ${C.blue}, ${C.lemon})`, borderRadius: 4, transition: "width 0.3s" }} />
          </div>
          <div style={{ ...s.card, marginBottom: 24 }}>
            <p style={{ fontWeight: 700, fontSize: 18, lineHeight: 1.6, marginBottom: 24 }}>{q.q}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {q.options.map((opt, i) => (
                <button key={i} onClick={() => answerQuiz(i)} style={{ padding: "14px 20px", borderRadius: 10, border: `2px solid ${borderColor}`, background: cardBg, color: textPrimary, textAlign: "left", cursor: "pointer", fontWeight: 500, fontSize: 15, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.borderColor = C.blue; e.target.style.background = dm ? "#1e3a5f" : C.bluePale; }}
                  onMouseLeave={e => { e.target.style.borderColor = borderColor; e.target.style.background = cardBg; }}>
                  <span style={{ fontWeight: 700, color: C.blue, marginRight: 10 }}>{String.fromCharCode(65 + i)}.</span> {opt}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setQuizState(null)} style={{ ...s.btn("outline"), fontSize: 13 }}>← Exit Quiz</button>
        </div>
      </div>
    );
  }

  if (quizState?.finished) {
    const { score, questions, pct, answers, courseCode } = quizState;
    const grade = pct >= 70 ? { label: "Excellent Performance – First Class Student! 🏆", color: C.success } : { label: "Keep Practicing – Greater Improvement Ahead 💪", color: C.warning };
    return (
      <div style={{ ...s.app, padding: 32, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ maxWidth: 750, width: "100%" }}>
          <div style={{ ...s.card, textAlign: "center", marginBottom: 32, padding: 48 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>{pct >= 70 ? "🏆" : "📚"}</div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: textPrimary, marginBottom: 8 }}>Quiz Complete!</h2>
            <div style={{ fontSize: 72, fontWeight: 900, color: pct >= 70 ? C.success : C.warning, marginBottom: 8 }}>{pct}%</div>
            <p style={{ fontSize: 18, fontWeight: 700, color: grade.color, marginBottom: 24 }}>{grade.label}</p>
            <p style={{ color: textSecondary, marginBottom: 32 }}>You scored {score} out of {questions.length} questions correctly.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => startQuiz(courseCode, quizState.mode)} style={s.btn("primary")}>🔄 Retake Quiz</button>
              <button onClick={() => { setQuizState(null); setPage("mcq"); }} style={s.btn("outline")}>← Back to MCQs</button>
            </div>
          </div>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Review Answers</h3>
          {questions.map((q, i) => {
            const correct = answers[i] === q.ans;
            return (
              <div key={i} style={{ ...s.card, marginBottom: 12, borderLeft: `4px solid ${correct ? C.success : C.danger}` }}>
                <p style={{ fontWeight: 600, marginBottom: 8, fontSize: 14 }}>{i + 1}. {q.q}</p>
                <p style={{ color: correct ? C.success : C.danger, fontWeight: 700, fontSize: 13 }}>
                  {correct ? "✅ Correct" : `❌ Your answer: ${q.options[answers[i]] || "Not answered"}`}
                </p>
                {!correct && <p style={{ color: C.success, fontWeight: 600, fontSize: 13 }}>✅ Correct: {q.options[q.ans]}</p>}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ── NOTES TOPIC DETAIL ───────────────────────────────────────
  if (page === "notes" && notesCourse && notesTopic !== null) {
    const course = COURSES.find(c => c.code === notesCourse);
    const topic = course?.topics[notesTopic];
    return (
      <div style={s.app}>
        <nav style={s.navbar}>
          <span style={s.navBrand}>📚 The Learning Arena</span>
          <button onClick={() => setNotesTopic(null)} style={{ ...s.btn("lemon"), fontSize: 13 }}>← Back to Topics</button>
        </nav>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px" }}>
          <span style={s.badge(C.blue)}>{notesCourse}</span>
          <h1 style={{ fontSize: 28, fontWeight: 800, marginTop: 12, marginBottom: 4 }}>{topic?.name}</h1>
          <p style={{ color: textSecondary, marginBottom: 8 }}>⏱ {topic?.duration} estimated study time</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
            {topic?.subtopics.map((st, i) => <span key={i} style={s.tag}>{st}</span>)}
          </div>
          <div style={{ ...s.card, lineHeight: 1.8, fontSize: 15 }} dangerouslySetInnerHTML={{ __html: topic?.notes || "<p>Notes coming soon.</p>" }} />
          <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
            <button onClick={() => { markTopic(notesCourse, notesTopic); }} style={s.btn("lemon")}>✓ Mark as Complete</button>
            <button onClick={() => { setPage("mcq"); setNotesTopic(null); }} style={s.btn("outline")}>📝 Take Quiz</button>
            {notesTopic < course.topics.length - 1 && (
              <button onClick={() => setNotesTopic(notesTopic + 1)} style={s.btn("primary")}>Next Topic →</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── NOTES COURSE LIST ────────────────────────────────────────
  if (page === "notes" && notesCourse) {
    const course = COURSES.find(c => c.code === notesCourse);
    return (
      <div style={s.app}>
        <nav style={s.navbar}>
          <span style={s.navBrand}>📚 The Learning Arena</span>
          <button onClick={() => setNotesCourse(null)} style={{ ...s.btn("lemon"), fontSize: 13 }}>← Back to Courses</button>
        </nav>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
          <span style={s.badge(C.blue)}>{course.code} · {course.units} Units</span>
          <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 12, marginBottom: 8 }}>{course.title}</h1>
          <p style={{ color: textSecondary, marginBottom: 40 }}>{course.description}</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {course.topics.map((topic, i) => (
              <div key={i} style={{ ...s.card, borderLeft: `4px solid ${course.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{i + 1}. {topic.name}</h3>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                      {topic.subtopics.map((st, j) => <span key={j} style={s.tag}>{st}</span>)}
                    </div>
                    <p style={{ color: textSecondary, fontSize: 13 }}>⏱ {topic.duration}</p>
                  </div>
                  <button onClick={() => setNotesTopic(i)} style={{ ...s.btn("primary"), whiteSpace: "nowrap" }}>📖 View Notes</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── COURSE DETAIL ────────────────────────────────────────────
  if (page === "courses" && selectedCourse) {
    const course = COURSES.find(c => c.code === selectedCourse);
    return (
      <div style={s.app}>
        <nav style={s.navbar}>
          <span style={s.navBrand}>📚 The Learning Arena</span>
          <button onClick={() => setSelectedCourse(null)} style={{ ...s.btn("lemon"), fontSize: 13 }}>← Back to Courses</button>
        </nav>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "40px 24px" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 24, flexWrap: "wrap" }}>
            <span style={{ fontSize: 48 }}>{course.icon}</span>
            <div>
              <span style={s.badge(C.blue)}>{course.code} · {course.units} Units</span>
              <h1 style={{ fontSize: 28, fontWeight: 800, marginTop: 8, marginBottom: 4 }}>{course.title}</h1>
              <p style={{ color: textSecondary }}>{course.description}</p>
            </div>
          </div>
          <div style={{ ...s.card, marginBottom: 24, padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontWeight: 700 }}>Your Progress</span>
              <span style={{ fontWeight: 800, color: C.blue }}>{courseProgress[course.code]}%</span>
            </div>
            <div style={s.progressBar(courseProgress[course.code], course.color)}>
              <div style={s.progressFill(courseProgress[course.code], course.color)} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
            <button onClick={() => { setPage("notes"); setNotesCourse(course.code); }} style={s.btn("primary")}>📝 View Notes</button>
            <button onClick={() => { setPage("mcq"); setSelectedCourse(null); }} style={s.btn("lemon")}>✏️ Take Quiz</button>
            <button onClick={() => { setPage("ai"); }} style={s.btn("outline")}>🤖 Ask AI</button>
          </div>
          <h2 style={{ fontWeight: 800, marginBottom: 20, fontSize: 22 }}>Course Outline</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {course.topics.map((topic, i) => (
              <div key={i} style={{ ...s.card, borderLeft: `4px solid ${course.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", cursor: "pointer", alignItems: "center" }}
                  onClick={() => setExpandedTopics(prev => ({ ...prev, [`${course.code}-${i}`]: !prev[`${course.code}-${i}`] }))}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{i + 1}. {topic.name}</span>
                    <span style={{ ...s.tag, marginLeft: 10, fontSize: 11 }}>⏱ {topic.duration}</span>
                  </div>
                  <span style={{ color: C.blue, fontWeight: 700 }}>{expandedTopics[`${course.code}-${i}`] ? "▲" : "▼"}</span>
                </div>
                {expandedTopics[`${course.code}-${i}`] && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: `1px solid ${borderColor}` }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                      {topic.subtopics.map((st, j) => <span key={j} style={s.tag}>{st}</span>)}
                    </div>
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                      <button onClick={() => { setPage("notes"); setNotesCourse(course.code); setNotesTopic(i); }} style={s.btn("sm")}>📖 View Notes</button>
                      <button onClick={() => markTopic(course.code, i)} style={{ ...s.btn("sm"), background: C.success, color: C.white }}>✓ Mark Complete</button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── MAIN PAGES ───────────────────────────────────────────────
  const renderPage = () => {
    // AUTH
    if (!user && (page === "dashboard")) {
      return (
        <div style={{ minHeight: "90vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ ...s.card, maxWidth: 440, width: "100%", padding: 40 }}>
            <h2 style={{ textAlign: "center", fontWeight: 800, fontSize: 26, marginBottom: 8 }}>
              {authMode === "login" ? "Welcome Back! 👋" : "Join The Arena 🎓"}
            </h2>
            <p style={{ textAlign: "center", color: textSecondary, marginBottom: 32, fontSize: 14 }}>
              {authMode === "login" ? "Sign in to continue your learning journey" : "Create your student account for 2025/2026"}
            </p>
            {authMode === "signup" && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Full Name</label>
                <input style={s.input} placeholder="e.g. Adewale Okonkwo" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} />
              </div>
            )}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Email Address</label>
              <input style={s.input} placeholder="student@university.edu.ng" type="email" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, display: "block" }}>Password</label>
              <input style={s.input} placeholder="••••••••" type="password" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} />
            </div>
            <button onClick={handleAuth} style={{ ...s.btn("primary"), width: "100%", padding: "14px", fontSize: 16, borderRadius: 10, background: `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` }}>
              {authMode === "login" ? "Sign In →" : "Create Account →"}
            </button>
            <p style={{ textAlign: "center", color: textSecondary, marginTop: 20, fontSize: 14 }}>
              {authMode === "login" ? "No account? " : "Have an account? "}
              <span style={{ color: C.blue, fontWeight: 700, cursor: "pointer" }} onClick={() => setAuthMode(authMode === "login" ? "signup" : "login")}>
                {authMode === "login" ? "Sign Up" : "Sign In"}
              </span>
            </p>
          </div>
        </div>
      );
    }

    switch (page) {
      case "home": return (
        <div>
          {/* Hero */}
          <div style={s.hero}>
            <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
              {[...Array(8)].map((_, i) => (
                <div key={i} style={{ position: "absolute", borderRadius: "50%", border: "1px solid rgba(232,240,0,0.15)", width: 200 + i * 80, height: 200 + i * 80, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animation: `pulse ${3 + i * 0.5}s ease-in-out infinite alternate` }} />
              ))}
            </div>
            <div style={{ position: "relative", zIndex: 2 }}>
              <div style={{ display: "inline-block", background: "rgba(232,240,0,0.12)", border: `1px solid ${C.lemon}`, borderRadius: 50, padding: "8px 20px", fontSize: 13, fontWeight: 700, color: C.lemon, marginBottom: 24 }}>
                🎓 Academic Year 2025/2026 · Accounting & Taxation
              </div>
              <h1 style={s.heroTitle}>The Learning<br /><span style={{ color: C.lemon }}>Arena</span></h1>
              <p style={s.heroSubtitle}>Your Smart Academic Hub for Accounting & Taxation Excellence</p>
              <p style={s.heroDesc}>Study smarter. Practice CBT exams. Learn with AI. Access comprehensive notes for all 12 courses in one premium platform.</p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
                <button onClick={() => setPage("courses")} style={s.ctaBtn(true)}>🚀 Start Learning</button>
                <button onClick={() => setPage("mcq")} style={s.ctaBtn(false)}>✏️ Practice MCQs</button>
                <button onClick={() => setPage("ai")} style={{ ...s.ctaBtn(false), borderColor: "rgba(255,255,255,0.4)" }}>🤖 Ask AI</button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ background: dm ? C.darkCard : C.blueDark, padding: "40px 24px" }}>
            <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 24 }}>
              {[["12", "Courses"], ["200+", "MCQs"], ["AI", "Powered"], ["CBT", "Ready"]].map(([val, label]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 36, fontWeight: 900, color: C.lemon }}>{val}</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontWeight: 600 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* About */}
          <div style={{ ...s.section }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
              <div>
                <span style={s.badge(C.blue)}>About The Platform</span>
                <h2 style={{ ...s.sectionTitle, marginTop: 12 }}>Study Smarter, Not Harder</h2>
                <p style={{ color: textSecondary, lineHeight: 1.8, marginBottom: 24 }}>
                  The Learning Arena is a comprehensive academic hub designed exclusively for Accounting & Taxation students at the university level. We combine intelligent learning tools with an extensive library of course content.
                </p>
                {["AI-powered study assistant & explanations", "CBT examination practice with instant feedback", "Comprehensive notes for all 12 courses", "Progress tracking & performance analytics", "Smart revision plans & personalized recommendations"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                    <span style={{ color: C.lemon, background: C.blue, width: 24, height: 24, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, flexShrink: 0 }}>✓</span>
                    <span style={{ color: textPrimary, fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["📊", "Financial Accounting", "Master debits, credits & financial statements"], ["🤖", "AI Tutor", "Get instant explanations 24/7"], ["✏️", "CBT Practice", "Simulate real exam conditions"], ["📈", "Analytics", "Track your progress & weak areas"]].map(([icon, title, desc]) => (
                  <div key={title} style={{ ...s.card, padding: 20 }}>
                    <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
                    <div style={{ fontWeight: 700, marginBottom: 6 }}>{title}</div>
                    <div style={{ fontSize: 13, color: textSecondary }}>{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Courses Preview */}
          <div style={{ background: dm ? "#0f172a" : C.offWhite, padding: "80px 24px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <span style={s.badge(C.lemon + "dd")}>12 Courses Available</span>
              <h2 style={{ ...s.sectionTitle, marginTop: 12 }}>Your 100 Level Courses</h2>
              <p style={{ ...s.sectionSubtitle }}>Complete course outlines, notes & MCQs for every subject</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
                {COURSES.slice(0, 6).map(course => (
                  <div key={course.code} style={{ ...s.courseCard, borderTop: `4px solid ${course.color}` }}
                    onClick={() => { setPage("courses"); setSelectedCourse(course.code); }}
                    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                    <div style={{ fontSize: 32, marginBottom: 12 }}>{course.icon}</div>
                    <span style={s.badge(course.color)}>{course.code}</span>
                    <h3 style={{ fontWeight: 700, fontSize: 15, marginTop: 8, marginBottom: 8, lineHeight: 1.4 }}>{course.title}</h3>
                    <p style={{ fontSize: 13, color: textSecondary, marginBottom: 16, lineHeight: 1.5 }}>{course.description.substring(0, 80)}...</p>
                    <span style={{ fontSize: 13, fontWeight: 600, color: C.blue }}>{course.units} Units · {course.topics.length} Topics →</span>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: "center", marginTop: 32 }}>
                <button onClick={() => setPage("courses")} style={s.btn("primary")}>View All 12 Courses →</button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer style={{ background: dm ? "#020617" : C.blueDark, color: "rgba(255,255,255,0.7)", padding: "60px 24px 24px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 48 }}>
                <div>
                  <h3 style={{ color: C.lemon, fontWeight: 900, fontSize: 20, marginBottom: 16 }}>The Learning Arena</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7 }}>Your smart academic hub for Accounting & Taxation excellence. Academic Year 2025/2026.</p>
                </div>
                <div>
                  <h4 style={{ color: C.white, fontWeight: 700, marginBottom: 16 }}>Quick Links</h4>
                  {navItems.map(n => <div key={n.id} onClick={() => setPage(n.id)} style={{ cursor: "pointer", fontSize: 14, marginBottom: 10, transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = C.lemon} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}>{n.icon} {n.label}</div>)}
                </div>
                <div>
                  <h4 style={{ color: C.white, fontWeight: 700, marginBottom: 16 }}>Courses</h4>
                  {COURSES.slice(0, 6).map(c => <div key={c.code} style={{ fontSize: 13, marginBottom: 8 }}>{c.code} – {c.title.split(" ").slice(0, 3).join(" ")}...</div>)}
                </div>
                <div>
                  <h4 style={{ color: C.white, fontWeight: 700, marginBottom: 16 }}>Student Support</h4>
                  <p style={{ fontSize: 14, marginBottom: 8 }}>📧 support@learningarena.ng</p>
                  <p style={{ fontSize: 14, marginBottom: 8 }}>📞 +234 800 LEARN NG</p>
                  <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
                    {["📘", "🐦", "📸", "💼"].map((icon, i) => (
                      <span key={i} style={{ background: "rgba(255,255,255,0.1)", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16 }}>{icon}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13 }}>
                <span>© 2025/2026 The Learning Arena. All rights reserved.</span>
                <span>Built by <span style={{ color: C.lemon, fontWeight: 700 }}>George Peter</span> — All rights reserved to George Peter</span>
              </div>
            </div>
          </footer>
        </div>
      );

      case "courses": return (
        <div style={s.section}>
          <span style={s.badge(C.blue)}>2025/2026 Academic Year</span>
          <h2 style={{ ...s.sectionTitle, marginTop: 12 }}>All Courses</h2>
          <p style={s.sectionSubtitle}>Browse all 12 courses for Accounting & Taxation — 100 Level</p>
          <div style={{ marginBottom: 24 }}>
            <input style={{ ...s.input, maxWidth: 400 }} placeholder="🔍 Search courses..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24 }}>
            {COURSES.filter(c => !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase())).map(course => (
              <div key={course.code} style={{ ...s.courseCard, borderTop: `4px solid ${course.color}` }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(26,79,170,0.15)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{course.icon}</div>
                <span style={s.badge(course.color)}>{course.code}</span>
                <span style={{ ...s.badge(C.gray), marginLeft: 8 }}>{course.units} Units</span>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginTop: 12, marginBottom: 8, lineHeight: 1.4 }}>{course.title}</h3>
                <p style={{ fontSize: 13, color: textSecondary, marginBottom: 16, lineHeight: 1.6 }}>{course.description}</p>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
                    <span>Progress</span><span style={{ color: C.blue }}>{courseProgress[course.code]}%</span>
                  </div>
                  <div style={s.progressBar()}>
                    <div style={s.progressFill(courseProgress[course.code], course.color)} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setSelectedCourse(course.code)} style={{ ...s.btn("primary"), flex: 1, fontSize: 13, padding: "10px 0" }}>Start Learning</button>
                  <button onClick={() => { setPage("notes"); setNotesCourse(course.code); }} style={{ ...s.btn("outline"), fontSize: 13, padding: "10px 16px" }}>📝</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

      case "ai": return (
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 24px", display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
          <div style={{ marginBottom: 24 }}>
            <span style={s.badge(C.blue)}>AI-Powered</span>
            <h2 style={{ ...s.sectionTitle, marginTop: 8 }}>🤖 Deep Learning with AI</h2>
            <p style={{ color: textSecondary, fontSize: 15 }}>Ask any question about your courses. Get instant, exam-focused explanations powered by Claude AI.</p>
          </div>
          <div style={{ ...s.card, flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", padding: 0 }}>
            <div style={{ padding: "16px 20px", borderBottom: `1px solid ${borderColor}`, background: dm ? "#1e3a5f" : C.bluePale, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg, ${C.blue}, ${C.lemon})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>Arena AI Tutor</div>
                <div style={{ fontSize: 12, color: C.success }}>● Online · Ready to help</div>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 8 }}>
                {["Explain depreciation", "What is inflation?", "Principles of Insurance", "The multiplier effect", "Macroeconomics basics"].map(suggestion => (
                  <button key={suggestion} onClick={() => setAiInput(suggestion)} style={{ ...s.tag, cursor: "pointer", border: `1px solid ${borderColor}`, background: cardBg, padding: "6px 14px", fontSize: 13 }}>{suggestion}</button>
                ))}
              </div>
              {aiMessages.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "80%", padding: "14px 18px", borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: msg.role === "user" ? `linear-gradient(135deg, ${C.blue}, ${C.blueDark})` : cardBg, color: msg.role === "user" ? C.white : textPrimary, fontSize: 14, lineHeight: 1.7, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", border: msg.role === "ai" ? `1px solid ${borderColor}` : "none", whiteSpace: "pre-wrap" }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div style={{ display: "flex", justifyContent: "flex-start" }}>
                  <div style={{ padding: "14px 18px", borderRadius: "18px 18px 18px 4px", background: cardBg, border: `1px solid ${borderColor}`, display: "flex", gap: 6, alignItems: "center" }}>
                    {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: C.blue, animation: `bounce 0.6s ease-in-out ${i * 0.15}s infinite alternate` }} />)}
                  </div>
                </div>
              )}
              <div ref={aiEndRef} />
            </div>
            <div style={{ padding: "16px 20px", borderTop: `1px solid ${borderColor}`, display: "flex", gap: 12 }}>
              <input style={{ ...s.input, flex: 1 }} placeholder="Ask about any topic, concept, or course..." value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendAiMessage()} />
              <button onClick={sendAiMessage} disabled={aiLoading} style={{ ...s.btn("primary"), padding: "12px 20px", opacity: aiLoading ? 0.6 : 1 }}>Send ➤</button>
            </div>
          </div>
          <style>{`@keyframes bounce { from { transform: translateY(0); } to { transform: translateY(-8px); } } @keyframes pulse { from { opacity: 0.3; transform: translate(-50%,-50%) scale(0.9); } to { opacity: 0.1; transform: translate(-50%,-50%) scale(1.05); } }`}</style>
        </div>
      );

      case "notes": return (
        <div style={s.section}>
          <span style={s.badge(C.blue)}>Study Notes</span>
          <h2 style={{ ...s.sectionTitle, marginTop: 12 }}>📝 Course Notes</h2>
          <p style={s.sectionSubtitle}>Select a course to access comprehensive topic-by-topic notes</p>
          <div style={{ marginBottom: 24 }}>
            <input style={{ ...s.input, maxWidth: 400 }} placeholder="🔍 Search notes..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {COURSES.filter(c => !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.code.toLowerCase().includes(searchQuery.toLowerCase())).map(course => (
              <div key={course.code} style={{ ...s.courseCard, borderLeft: `4px solid ${course.color}`, cursor: "pointer" }}
                onClick={() => setNotesCourse(course.code)}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <span style={{ fontSize: 28 }}>{course.icon}</span>
                  <div>
                    <span style={s.badge(course.color)}>{course.code}</span>
                    <p style={{ fontWeight: 700, fontSize: 14, marginTop: 4, lineHeight: 1.3 }}>{course.title}</p>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: textSecondary, marginBottom: 16 }}>{course.topics.length} topics with comprehensive notes</p>
                <button style={{ ...s.btn("primary"), fontSize: 13, width: "100%" }}>📖 Open Notes</button>
              </div>
            ))}
          </div>
        </div>
      );

      case "mcq": return (
        <div style={s.section}>
          <span style={s.badge(C.blue)}>CBT Exam System</span>
          <h2 style={{ ...s.sectionTitle, marginTop: 12 }}>✏️ MCQ Practice</h2>
          <p style={s.sectionSubtitle}>Select a course and mode to start your practice exam</p>
          {quizHistory.length > 0 && (
            <div style={{ ...s.card, marginBottom: 40 }}>
              <h3 style={{ fontWeight: 700, marginBottom: 16 }}>📊 Recent Quiz History</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {quizHistory.slice(-5).reverse().map((h, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: dm ? "#1e293b" : C.offWhite, borderRadius: 8 }}>
                    <span style={{ fontWeight: 600, fontSize: 14 }}>{h.course}</span>
                    <span style={{ fontWeight: 700, color: h.pct >= 70 ? C.success : C.warning }}>{h.pct}% ({h.score}/{h.total})</span>
                    <span style={{ fontSize: 12, color: textSecondary }}>{h.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 24 }}>
            {COURSES.filter(c => MCQ_BANK[c.code]).map(course => (
              <div key={course.code} style={{ ...s.card, borderTop: `4px solid ${course.color}` }}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
                  <span style={{ fontSize: 28 }}>{course.icon}</span>
                  <div>
                    <span style={s.badge(course.color)}>{course.code}</span>
                    <h3 style={{ fontWeight: 700, fontSize: 14, marginTop: 4, lineHeight: 1.3 }}>{course.title}</h3>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: textSecondary, marginBottom: 16 }}>{MCQ_BANK[course.code].length} questions available</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[{ label: "10 Questions · 5 mins", count: 10 }, { label: "20 Questions · 10 mins", count: 20 }, { label: "35 Questions · Exam Ready · 15 mins", count: 35 }].map(mode => (
                    <button key={mode.count} onClick={() => startQuiz(course.code, mode.count)}
                      style={{ ...s.btn(mode.count === 35 ? "lemon" : "outline"), fontSize: 13, padding: "10px 16px" }}>
                      {mode.count === 35 ? "🏆 " : ""}{mode.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ ...s.card, marginTop: 40, background: dm ? "#1e3a5f" : C.bluePale, border: `1px solid ${C.blue}33` }}>
            <h3 style={{ fontWeight: 700, color: C.blue, marginBottom: 12 }}>📋 Grading System</h3>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ ...s.badge(C.success), fontSize: 14 }}>70% – 100%</span><span style={{ fontWeight: 600 }}>Excellent Performance – First Class Student 🏆</span></div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ ...s.badge(C.warning), fontSize: 14 }}>Below 70%</span><span style={{ fontWeight: 600 }}>Keep Practicing – Greater Improvement Ahead 💪</span></div>
            </div>
          </div>
        </div>
      );

      case "dashboard": {
        if (!user) return null;
        const totalProgress = Math.round(Object.values(courseProgress).reduce((a, b) => a + b, 0) / COURSES.length);
        const avgScore = quizHistory.length ? Math.round(quizHistory.reduce((a, b) => a + b.pct, 0) / quizHistory.length) : 0;
        return (
          <div style={s.section}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20, marginBottom: 40 }}>
              <div>
                <span style={s.badge(C.blue)}>Student Dashboard · 2025/2026</span>
                <h2 style={{ ...s.sectionTitle, marginTop: 8 }}>Welcome back, {user.name}! 👋</h2>
                <p style={{ color: textSecondary }}>{user.dept} · {user.level} · Matric: {user.matric}</p>
              </div>
              <div style={{ ...s.card, padding: "12px 20px", display: "flex", gap: 16, alignItems: "center" }}>
                <span style={{ fontSize: 40 }}>🎓</span>
                <div>
                  <div style={{ fontWeight: 800 }}>{user.name}</div>
                  <div style={{ fontSize: 12, color: textSecondary }}>{user.email}</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20, marginBottom: 40 }}>
              {[
                { label: "Overall Progress", value: totalProgress + "%", icon: "📈", color: C.blue },
                { label: "Courses Enrolled", value: "12", icon: "📚", color: C.lemon },
                { label: "Quizzes Taken", value: quizHistory.length, icon: "✏️", color: C.success },
                { label: "Avg Score", value: avgScore + "%", icon: "🏆", color: C.warning },
              ].map(stat => (
                <div key={stat.label} style={{ ...s.stat, borderTop: `4px solid ${stat.color}` }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{stat.icon}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: 13, color: textSecondary, fontWeight: 600 }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Course Progress */}
            <div style={{ ...s.card, marginBottom: 32 }}>
              <h3 style={{ fontWeight: 800, marginBottom: 24, fontSize: 20 }}>📊 Course Progress</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {COURSES.map(course => (
                  <div key={course.code}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <span>{course.icon}</span>
                        <span style={{ fontWeight: 600, fontSize: 14 }}>{course.code} – {course.title.split(" ").slice(0, 4).join(" ")}...</span>
                      </div>
                      <span style={{ fontWeight: 800, color: courseProgress[course.code] >= 70 ? C.success : courseProgress[course.code] >= 40 ? C.warning : C.blue }}>{courseProgress[course.code]}%</span>
                    </div>
                    <div style={s.progressBar()}>
                      <div style={s.progressFill(courseProgress[course.code], course.color)} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
              {[
                { label: "Continue Learning", icon: "🚀", action: () => setPage("courses"), color: C.blue },
                { label: "Practice MCQs", icon: "✏️", action: () => setPage("mcq"), color: C.lemon },
                { label: "Ask AI Tutor", icon: "🤖", action: () => setPage("ai"), color: C.success },
                { label: "Browse Notes", icon: "📝", action: () => setPage("notes"), color: C.warning },
              ].map(item => (
                <button key={item.label} onClick={item.action} style={{ padding: 24, borderRadius: 16, border: "none", background: cardBg, cursor: "pointer", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid ${borderColor}`, transition: "all 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontWeight: 700, color: item.color }}>{item.label}</div>
                </button>
              ))}
            </div>
          </div>
        );
      }

      default: return null;
    }
  };

  return (
    <div style={s.app}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } @keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } } @keyframes pulse { 0%,100% { opacity:0.2; transform: translate(-50%,-50%) scale(1); } 50% { opacity:0.1; transform: translate(-50%,-50%) scale(1.1); } } body { overflow-x: hidden; }`}</style>

      {/* Notification */}
      {notification && (
        <div style={{ position: "fixed", top: 80, right: 24, zIndex: 999, background: notification.type === "error" ? C.danger : C.success, color: C.white, padding: "12px 24px", borderRadius: 10, fontWeight: 700, fontSize: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.2)", animation: "fadeIn 0.3s ease" }}>
          {notification.type === "error" ? "❌ " : "✅ "}{notification.msg}
        </div>
      )}

      {/* Navbar */}
      <nav style={s.navbar}>
        <span style={s.navBrand} onClick={() => setPage("home")}>🎓 The Learning Arena</span>
        <div style={{ ...s.navLinks, display: "flex" }}>
          {navItems.map(n => (
            <button key={n.id} style={s.navLink(page === n.id)} onClick={() => setPage(n.id)}>
              {n.icon} <span style={{ display: window.innerWidth < 768 ? "none" : "inline" }}>{n.label}</span>
            </button>
          ))}
          <button onClick={() => setDarkMode(!darkMode)} style={{ ...s.navLink(false), fontSize: 18 }}>{darkMode ? "☀️" : "🌙"}</button>
          {user ? (
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: C.lemon, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: C.blueDark, cursor: "pointer", fontSize: 14 }} onClick={() => setPage("dashboard")}>
              {user.name.charAt(0)}
            </div>
          ) : (
            <button onClick={() => setPage("dashboard")} style={{ ...s.btn("lemon"), fontSize: 13, padding: "8px 16px" }}>Sign In</button>
          )}
        </div>
      </nav>

      {/* Page */}
      {renderPage()}
    </div>
  );
}
