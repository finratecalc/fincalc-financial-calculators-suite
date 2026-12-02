import React, { useState, useEffect, useCallback } from 'react';
import { CalculatorType, MarketRate, RecentCalculation } from './types';
import { Header } from './components/Header';
import { MortgageCalculator } from './components/MortgageCalculator';
import { TakeHomePayCalculator } from './components/TakeHomePayCalculator';
import { Retirement401kCalculator } from './components/Retirement401kCalculator';
import { AutoLoanCalculator } from './components/AutoLoanCalculator';
import { PersonalLoanCalculator } from './components/PersonalLoanCalculator';
import { CompoundInterestCalculator } from './components/CompoundInterestCalculator';
import { ExtraPaymentsCalculator } from './components/ExtraPaymentsCalculator';
import { InflationCalculator } from './components/InflationCalculator';
import { AllCalculatorsDirectory } from './components/AllCalculatorsDirectory';
import { ScenarioComparisonModal } from './components/ScenarioComparisonModal';
import { ReportModal } from './components/ReportModal';
import { Footer } from './components/Footer';
import { calculateMortgage } from './utils/calculators';
import {
  applyCalculatorSEO,
  applyInfoPageSEO,
  CALC_SEO_META,
  getCalcFromPathname,
  getInfoPageFromPathname,
  InfoPageType,
} from './seoConfig';

export default function App() {
  const [activeCalc, setActiveCalc] = useState<CalculatorType>(() =>
    getCalcFromPathname(window.location.pathname)
  );
  const [infoPage, setInfoPage] = useState<InfoPageType | null>(() =>
    getInfoPageFromPathname(window.location.pathname)
  );
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('US Financial Analysis Report');
  const [reportData, setReportData] = useState<any>(null);

  // Sync URL and dynamic SEO tags whenever route changes
  useEffect(() => {
    if (infoPage) {
      applyInfoPageSEO(infoPage);
    } else {
      applyCalculatorSEO(activeCalc);
    }
  }, [activeCalc, infoPage]);

  // Support browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setInfoPage(getInfoPageFromPathname(window.location.pathname));
      setActiveCalc(getCalcFromPathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToCalc = useCallback((type: CalculatorType) => {
    setInfoPage(null);
    setActiveCalc(type);
    const meta = CALC_SEO_META[type] ?? CALC_SEO_META.mortgage;
    if (window.location.pathname !== meta.slug) {
      window.history.pushState({}, '', meta.slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Recent calculations state initialized from localStorage
  const [recentCalculations, setRecentCalculations] = useState<RecentCalculation[]>(() => {
    try {
      const saved = localStorage.getItem('finratecalc_recent');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // ignore
    }
    return [
      {
        id: 'rec-1',
        type: 'mortgage',
        title: 'Mortgage: $400,000 (30-Yr)',
        subtitle: '20% Down · 6.5% Interest Rate',
        timestamp: Date.now() - 1000 * 60 * 15,
        summaryValue: '$2,539.28/mo',
        data: { homePrice: 400000, term: 30, rate: 6.5 },
      },
      {
        id: 'rec-2',
        type: 'take-home',
        title: 'Take-Home Pay ($95k Salary)',
        subtitle: 'California · Single · Bi-Weekly',
        timestamp: Date.now() - 1000 * 60 * 60,
        summaryValue: '$2,410.60/chk',
        data: { gross: 95000, state: 'CA' },
      },
      {
        id: 'rec-3',
        type: '401k',
        title: '401(k) Retirement Nest Egg',
        subtitle: 'Age 30 to 65 · 10% Contribution',
        timestamp: Date.now() - 1000 * 60 * 120,
        summaryValue: '$1,842,500',
        data: { currentAge: 30, retireAge: 65 },
      },
    ];
  });

  // Save recents to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('finratecalc_recent', JSON.stringify(recentCalculations));
    } catch (e) {
      // ignore
    }
  }, [recentCalculations]);

  // Handle clicking market rate in the top bar
  const handleApplyMarketRate = (rate: MarketRate) => {
    if (rate.targetCalc) {
      navigateToCalc(rate.targetCalc);
    }
  };

  // Open formatted PDF report
  const handleOpenReport = (title?: string, data?: any) => {
    if (title && data) {
      setReportTitle(title);
      setReportData(data);
    } else {
      const defaultCalc = calculateMortgage({
        homePrice: 400000,
        downPaymentPercent: 20,
        downPaymentDollar: 80000,
        downPaymentMode: 'percent',
        loanTermYears: 30,
        interestRate: 6.5,
        propertyTaxAnnual: 4800,
        homeInsuranceAnnual: 1400,
        hoaAnnual: 0,
        pmiRate: 0.58,
        includePmiAuto: true,
        extraPaymentMonthly: 0,
        extraPaymentAnnual: 0,
        extraPaymentOneTime: 0,
        extraPaymentOneTimeMonth: 1,
        startDate: '2026-11',
      });
      setReportTitle('Mortgage Loan & Escrow Report');
      setReportData({
        type: 'mortgage',
        inputs: { homePrice: 400000, loanTermYears: 30, interestRate: 6.5 },
        result: defaultCalc,
      });
    }
    setIsReportOpen(true);
  };

  const handleSelectRecent = (item: RecentCalculation) => {
    navigateToCalc(item.type);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <Header
        activeCalc={activeCalc}
        onSelectCalc={navigateToCalc}
        onOpenReport={() => handleOpenReport()}
        onOpenCompare={() => setIsCompareOpen(true)}
        onApplyMarketRate={handleApplyMarketRate}
        recentCalculations={recentCalculations}
        onSelectRecent={handleSelectRecent}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {infoPage === 'methodology' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Methodology &amp; Market Data Sources</h1>
            <p className="text-slate-600 leading-relaxed">
              FinRateCalc models US loan amortization, PMI drop-off thresholds (78%–80% LTV), IRS 2026 401(k)
              elective deferral limits ($23,500), and Federal income &amp; FICA tax withholdings using standard
              institutional formulas.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Benchmark rates shown in the market ticker reference Freddie Mac Primary Mortgage Market Survey (PMMS),
              Federal Reserve Economic Data (FRED), and Bureau of Labor Statistics (BLS) CPI indicators.
            </p>
            <button
              type="button"
              onClick={() => navigateToCalc('mortgage')}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
            >
              Back to Mortgage Calculator
            </button>
          </section>
        )}

        {infoPage === 'privacy-trust' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Privacy &amp; Trust Commitment</h1>
            <p className="text-slate-600 leading-relaxed">
              All mortgage, salary, auto loan, and retirement calculations run 100% locally inside your web browser.
              FinRateCalc does not collect, sell, or transmit your personal income, loan amounts, or tax inputs to
              third-party brokers.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Recent calculation history is stored only in your browser&apos;s local storage so you can clear it anytime.
            </p>
            <button
              type="button"
              onClick={() => navigateToCalc('mortgage')}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
            >
              Back to Calculators
            </button>
          </section>
        )}

        {infoPage === 'contact' && (
          <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Contact FinRateCalc</h1>
            <p className="text-slate-600 leading-relaxed">
              Have feedback on a calculation formula, US tax bracket update, or feature suggestion? Reach our team at{' '}
              <a href="mailto:support@finratecalc.com" className="text-emerald-700 font-semibold underline">
                support@finratecalc.com
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => navigateToCalc('mortgage')}
              className="inline-flex items-center px-4 py-2 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
            >
              Back to Calculators
            </button>
          </section>
        )}

        {!infoPage && activeCalc === 'mortgage' && (
          <MortgageCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'take-home' && (
          <TakeHomePayCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === '401k' && (
          <Retirement401kCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'auto-loan' && (
          <AutoLoanCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'personal-loan' && (
          <PersonalLoanCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'compound' && (
          <CompoundInterestCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'extra-payments' && (
          <ExtraPaymentsCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'inflation' && (
          <InflationCalculator onOpenReport={handleOpenReport} />
        )}

        {!infoPage && activeCalc === 'directory' && (
          <AllCalculatorsDirectory onSelectCalc={navigateToCalc} />
        )}
      </main>

      {/* Footer */}
      <Footer onSelectCalc={navigateToCalc} />

      {/* Modals */}
      <ScenarioComparisonModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
      />

      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        reportTitle={reportTitle}
        reportData={reportData}
      />
    </div>
  );
}
