'use client';

export function PrintWorksheet() {
  return <button className="button" onClick={() => window.print()}>Print worksheet</button>;
}
