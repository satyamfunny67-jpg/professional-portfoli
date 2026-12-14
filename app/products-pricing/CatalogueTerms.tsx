'use client';

import { useState } from 'react';
import styles from './products-pricing.module.css';

export type CatalogueTier = {
  key: 'monthly' | 'quarterly' | 'yearly';
  button: string;
  name: string;
  note: string;
  amount: string;
};

/**
 * Catalogue plan: Monthly / Quarterly / Yearly switch.
 * Shows the selected term's monthly rate inside the card.
 */
export default function CatalogueTerms({ tiers }: { tiers: CatalogueTier[] }) {
  const [active, setActive] = useState<CatalogueTier['key']>('monthly');
  const tier = tiers.find((t) => t.key === active) ?? tiers[0];

  return (
    <div>
      <div className={styles.termGroup} role="group" aria-label="Choose a billing term">
        {tiers.map((t) => {
          const selected = t.key === active;
          return (
            <button
              key={t.key}
              type="button"
              aria-pressed={selected}
              className={selected ? `${styles.termBtn} ${styles.termBtnActive}` : styles.termBtn}
              onClick={() => setActive(t.key)}
            >
              {t.button}
            </button>
          );
        })}
      </div>

      <div className={styles.priceRow} aria-live="polite">
        <span className={styles.price}>{tier.amount}</span>
        <span className={styles.priceUnit}>/ month</span>
        <span className={styles.priceNote}>
          {tier.name} · {tier.note}
        </span>
      </div>
    </div>
  );
}
