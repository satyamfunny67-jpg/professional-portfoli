'use client';

import { useEffect } from 'react';
import { HOME_BEHAVIOUR_JS } from './home-behaviour';

/**
 * Runs the home page scripts (booking, phone picker, feedback, analytics)
 * once the home markup is in the DOM. Runs on every mount, so the page still
 * works after a client-side navigation from Products & Pricing.
 */
export default function HomeBehaviour() {
  useEffect(() => {
    try {
      new Function(HOME_BEHAVIOUR_JS)();
    } catch (err) {
      console.error('Home page scripts failed to run', err);
    }
  }, []);

  return null;
}
