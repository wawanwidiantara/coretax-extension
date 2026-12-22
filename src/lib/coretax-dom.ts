// Selectors and value formats of the CoreTax invoice grid (PrimeNG table).

// PrimeNG keeps the checked state on the styled box, not on the hidden <input>.
export const CHECKED_ROW_SELECTOR = 'table tbody tr [role="checkbox"][aria-checked="true"]';

export const PDF_BUTTON_SELECTOR = 'button[aria-label="Ekspor ke PDF"]';

const MONTHS = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];

// ("November", "2026") => "112026"; empty string when the month is not recognised.
export function toPeriod(month: string, year: string): string {
    const index = MONTHS.indexOf(month.trim().toLowerCase());
    return index < 0 ? '' : `${String(index + 1).padStart(2, '0')}${year.trim()}`;
}
