export interface ToolTarget {
  readonly href: string;
  readonly title: string;
  readonly text: string;
}

/** oriz.in app tools that posts link to with <ToolLink app="..." tool="..." />. */
export const TOOLS: Readonly<Record<string, ToolTarget>> = {
  'money/gst': {
    href: 'https://oriz.in/money/gst/',
    title: 'GST calculator',
    text: 'Add or remove GST at any rate and split CGST, SGST and IGST.',
  },
  'money/income-tax': {
    href: 'https://oriz.in/money/income-tax/',
    title: 'Income tax calculator',
    text: 'Compare old and new regime tax for the current tax year.',
  },
  'money/emi': {
    href: 'https://oriz.in/money/emi/',
    title: 'EMI calculator',
    text: 'Work out the monthly instalment and total interest on a loan.',
  },
  'documents/invoice': {
    href: 'https://oriz.in/invoice/',
    title: 'Free GST invoice generator',
    text: 'Make a GST-ready tax invoice in your browser. Nothing is uploaded.',
  },
};
