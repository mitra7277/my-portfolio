export const proposedRates = {
  starter: 4999,
  business: 8999,
  premium: 14999,
  ecommerce: 19999,
};

const projectBands = {
  starter: { low: proposedRates.starter, high: proposedRates.starter + 1500, baselinePages: 1 },
  business: { low: proposedRates.business, high: proposedRates.business + 2500, baselinePages: 5 },
  premium: { low: proposedRates.premium, high: proposedRates.premium + 5000, baselinePages: 5 },
  ecommerce: { low: proposedRates.ecommerce, high: proposedRates.ecommerce + 7000, baselinePages: 8 },
};

const addOnRanges = {
  animations: [1800, 3200],
  booking: [2000, 4000],
  payments: [1500, 3000],
  aiAssistant: [3500, 6000],
  dashboard: [3000, 5500],
  cms: [2500, 4500],
  hostingSetup: [500, 1500],
};

export function estimateProject(options) {
  const band = projectBands[options.projectType];
  if (!band) {
    return { customQuote: true, low: null, high: null, maintenanceQuotedSeparately: true };
  }

  let low = band.low;
  let high = band.high;
  const extraPages = Math.max(0, Number(options.pages || 1) - band.baselinePages);
  low += extraPages * 500;
  high += extraPages * 800;

  if (options.complexity === "custom") {
    low += 2000;
    high += 4000;
  } else if (options.complexity === "detailed") {
    low += 5000;
    high += 8000;
  }

  for (const [feature, range] of Object.entries(addOnRanges)) {
    if (options.features?.[feature]) {
      low += range[0];
      high += range[1];
    }
  }

  return {
    customQuote: false,
    low,
    high,
    maintenanceQuotedSeparately: Boolean(options.features?.maintenance),
  };
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
