import { CalculatorType } from './types';

export interface CalcSeoMeta {
  slug: string;
  title: string;
  description: string;
  name: string;
  faqs: { question: string; answer: string }[];
}

export type InfoPageType = 'methodology' | 'privacy-trust' | 'contact';

const SITE_ORIGIN = 'https://finratecalc.com';

export const CALC_SEO_META: Record<string, CalcSeoMeta> = {
  mortgage: {
    slug: '/',
    name: 'US Mortgage Calculator',
    title: 'US Mortgage Calculator – Taxes, PMI & Payoff | FinRateCalc',
    description:
      'Estimate monthly US mortgage payments with property tax, homeowners insurance, PMI, and extra payoff savings using live FRED benchmark rates.',
    faqs: [
      {
        question: 'How much down payment do I really need in the US?',
        answer:
          'While 20% down eliminates Private Mortgage Insurance (PMI), conventional loans start at 3% down, FHA loans at 3.5%, and VA/USDA loans offer 0% down for eligible borrowers.',
      },
      {
        question: 'Should I choose a 15-year or a 30-year fixed loan?',
        answer:
          'A 30-year loan keeps monthly payments lower, while a 15-year fixed loan carries a lower interest rate and cuts total lifetime interest dramatically.',
      },
      {
        question: 'When does PMI automatically drop off a conventional mortgage?',
        answer:
          'Under the federal Homeowners Protection Act, lenders must automatically cancel PMI once your scheduled loan-to-value (LTV) ratio reaches 78%, and you can request cancellation at 80% LTV.',
      },
    ],
  },
  'personal-loan': {
    slug: '/personal-loan-calculator',
    name: 'Personal Loan Calculator',
    title: 'Personal Loan Calculator – Fixed APR & Payoff | FinRateCalc',
    description:
      'Calculate fixed-rate personal loan monthly payments, APR, origination fees, and early payoff savings across 12 to 84 month bank and online loan terms.',
    faqs: [
      {
        question: 'Does paying off a personal loan early save interest?',
        answer:
          'Yes, provided your lender does not charge a prepayment penalty. Reducing principal early lowers remaining interest accruals.',
      },
      {
        question: 'What is a good APR for an unsecured personal loan?',
        answer:
          'Borrowers with excellent credit (740+ FICO) typically qualify for single-digit to low-teens APRs, while average credit scores see higher fixed rates depending on loan term.',
      },
      {
        question: 'How does an origination fee affect personal loan cost?',
        answer:
          'An origination fee (typically 1% to 8%) is either deducted from your loan proceeds or added to the balance, increasing your effective APR above the base interest rate.',
      },
    ],
  },
  compound: {
    slug: '/compound-interest-calculator',
    name: 'Compound Interest Calculator',
    title: 'Compound Interest Calculator – Growth | FinRateCalc',
    description:
      'Project US investment growth with monthly contributions, daily or annual compounding, S&P 500 benchmarks, and inflation-adjusted returns.',
    faqs: [
      {
        question: 'What is the Rule of 72 in compound interest?',
        answer:
          'Divide 72 by your annual rate of return to estimate how many years it takes for an investment to double (e.g., at 8%, 72 / 8 = 9 years).',
      },
      {
        question: 'Does daily compounding earn much more than monthly compounding?',
        answer:
          'Daily compounding earns slightly more than monthly or annual compounding at the same nominal rate, though regular monthly contributions usually have a far larger impact on ending wealth.',
      },
    ],
  },
  'auto-loan': {
    slug: '/auto-loan-calculator',
    name: 'Auto Loan Calculator',
    title: 'Auto Loan & Car Calculator with Taxes and Fees | FinRateCalc',
    description:
      'Calculate monthly car loan payments with trade-in value, state sales tax, dealer doc fees, down payment, and 36 to 84 month financing comparisons.',
    faqs: [
      {
        question: 'Does a trade-in reduce car sales tax?',
        answer:
          'In most US states, sales tax is calculated on the difference between the vehicle price and your trade-in allowance.',
      },
      {
        question: 'Are dealer doc fees and title fees included in an auto loan?',
        answer:
          'Yes, if you roll taxes, title, registration, and dealer documentation fees into your financing instead of paying them upfront, those fees increase your monthly payment and total interest.',
      },
    ],
  },
  '401k': {
    slug: '/401k-retirement-calculator',
    name: '401(k) Retirement Calculator',
    title: '401(k) Retirement Calculator – 2026 Match | FinRateCalc',
    description:
      'Forecast your 401(k) retirement nest egg with employer matching, salary growth, catch-up limits, and the $23,500 IRS contribution cap.',
    faqs: [
      {
        question: 'Does employer match count toward the $23,500 401(k) cap?',
        answer:
          'No. The $23,500 cap applies to your own elective deferrals; employer matching falls under the higher combined IRS plan limit.',
      },
      {
        question: 'How much should I contribute to get my full employer match?',
        answer:
          'Contribute at least enough to capture 100% of your employer matching formula (commonly 3% to 6% of gross salary), since matching contributions are an immediate 100% return.',
      },
    ],
  },
  'extra-payments': {
    slug: '/extra-mortgage-payment-calculator',
    name: 'Mortgage Payoff & Extra Payment Calculator',
    title: 'Mortgage Payoff Calculator – Extra Payments & Early Payoff | FinRateCalc',
    description:
      'Free mortgage payoff calculator with extra monthly, biweekly, or lump-sum principal payments. View your early payoff calendar and total interest saved.',
    faqs: [
      {
        question: 'How many years does one extra mortgage payment per year save?',
        answer:
          'Making one extra principal-and-interest payment per year on a typical 30-year mortgage around 6.5% can cut roughly 4 to 5 years off your loan.',
      },
      {
        question: 'Is paying extra every month better than a yearly lump sum?',
        answer:
          'Paying extra monthly reduces your principal balance sooner, saving slightly more interest than waiting to make a single lump-sum payment at the end of the year.',
      },
      {
        question: 'Do biweekly mortgage payments pay off a home faster?',
        answer:
          'Yes. Paying half your monthly mortgage every two weeks results in 26 half-payments (13 full payments) per year instead of 12, accelerating your mortgage payoff.',
      },
      {
        question: 'Should I tell my lender to apply extra payments to principal?',
        answer:
          'Always specify "apply to principal only" when submitting extra mortgage payments so your servicer does not hold the funds as an advance toward next month interest.',
      },
    ],
  },
  inflation: {
    slug: '/inflation-calculator',
    name: 'US Inflation Calculator',
    title: 'US Inflation Calculator – CPI Purchasing Power | FinRateCalc',
    description:
      'Measure how US Consumer Price Index (CPI) inflation erodes purchasing power and estimate future costs of living over 5 to 40 years.',
    faqs: [
      {
        question: 'What US inflation rate should I use for long-term planning?',
        answer:
          'Financial planners commonly test 2.5% to 3.0% annualized inflation alongside current BLS CPI readings.',
      },
      {
        question: 'How does inflation affect cash savings vs investments?',
        answer:
          'If your savings account APY is lower than the annual CPI inflation rate, your real purchasing power shrinks each year even though your nominal dollar balance grows.',
      },
    ],
  },
  'take-home': {
    slug: '/take-home-pay-calculator',
    name: 'US Take-Home Pay Calculator',
    title: 'US Take-Home Pay Calculator – Net Salary | FinRateCalc',
    description:
      'Convert gross annual salary or hourly pay into net biweekly and monthly take-home pay after Federal brackets, FICA, and 401(k) deductions.',
    faqs: [
      {
        question: 'How do 401(k) contributions affect take-home pay?',
        answer:
          'Traditional pre-tax 401(k) deferrals reduce Federal taxable wages dollar-for-dollar, lowering current tax withholding.',
      },
      {
        question: 'What taxes are included in FICA deductions?',
        answer:
          'FICA consists of 6.2% Social Security tax (up to the annual wage base limit) and 1.45% Medicare tax on all earned wages.',
      },
    ],
  },
  directory: {
    slug: '/financial-calculators',
    name: 'US Financial Calculators Directory',
    title: 'US Financial Calculators Directory | FinRateCalc',
    description:
      'Browse all free US financial calculators on FinRateCalc: mortgage payoff, personal loan, auto loan, 401(k), compound interest, inflation, and paycheck tools.',
    faqs: [
      {
        question: 'Are all FinRateCalc calculators free to use?',
        answer:
          'Yes. Every calculator runs locally in your browser with PDF report and comparison support at zero cost.',
      },
    ],
  },
};

export const INFO_PAGE_SEO_META: Record<InfoPageType, CalcSeoMeta> = {
  methodology: {
    slug: '/methodology',
    name: 'Methodology & Market Data Sources',
    title: 'Methodology & Data Sources | FinRateCalc',
    description:
      'Learn how FinRateCalc computes mortgage amortization, IRS 2026 401(k) caps, Federal tax brackets, and FRED benchmark market rates.',
    faqs: [
      {
        question: 'Where do FinRateCalc benchmark rates come from?',
        answer:
          'Reference rates are aligned with Federal Reserve Economic Data (FRED), Freddie Mac PMMS, IRS contribution limits, and BLS CPI reports.',
      },
    ],
  },
  'privacy-trust': {
    slug: '/privacy-trust',
    name: 'Privacy & Trust Commitment',
    title: 'Privacy & Trust Commitment | FinRateCalc',
    description:
      'FinRateCalc processes all financial calculations locally in your browser without selling personal income, debt, or credit data.',
    faqs: [
      {
        question: 'Does FinRateCalc store my financial inputs on a server?',
        answer:
          'No. Your calculator inputs stay locally inside your browser and are never transmitted to third-party data brokers.',
      },
    ],
  },
  contact: {
    slug: '/contact',
    name: 'Contact FinRateCalc',
    title: 'Contact FinRateCalc | FinRateCalc',
    description:
      'Get in touch with the FinRateCalc team for rate corrections, calculator feedback, or support inquiries.',
    faqs: [
      {
        question: 'How can I report a rate update or bug?',
        answer:
          'Reach out to our editorial and engineering team via our official contact page with the calculator URL and details.',
      },
    ],
  },
};

export function getCalcFromPathname(pathname: string): CalculatorType {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase();
  const matchedEntry = Object.entries(CALC_SEO_META).find(([, meta]) => meta.slug === clean);
  return (matchedEntry ? matchedEntry[0] : 'mortgage') as CalculatorType;
}

export function getInfoPageFromPathname(pathname: string): InfoPageType | null {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase();
  const matchedEntry = Object.entries(INFO_PAGE_SEO_META).find(([, meta]) => meta.slug === clean);
  return matchedEntry ? (matchedEntry[0] as InfoPageType) : null;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function applySeoMeta(meta: CalcSeoMeta) {
  const canonicalUrl = meta.slug === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${meta.slug}`;

  document.title = meta.title;
  upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.href = canonicalUrl;

  const jsonLdGraph = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: meta.name,
      url: canonicalUrl,
      description: meta.description,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_ORIGIN}/`,
        },
        ...(meta.slug !== '/'
          ? [
              {
                '@type': 'ListItem',
                position: 2,
                name: meta.name,
                item: canonicalUrl,
              },
            ]
          : []),
      ],
    },
  ];

  let script = document.getElementById('finrate-dynamic-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'finrate-dynamic-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLdGraph);
}

export function applyCalculatorSEO(calcType: CalculatorType) {
  const meta = CALC_SEO_META[calcType] ?? CALC_SEO_META.mortgage;
  applySeoMeta(meta);
}

export function applyInfoPageSEO(page: InfoPageType) {
  const meta = INFO_PAGE_SEO_META[page];
  applySeoMeta(meta);
}
