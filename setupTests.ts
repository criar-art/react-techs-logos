/// <reference types='vitest/globals' />

import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest'
import { configure } from '@testing-library/react';

// Logos are loaded on demand: the first import of each one can be slow on a cold run (CI).
configure({ asyncUtilTimeout: 10000 });

global.fetch = vi.fn();
