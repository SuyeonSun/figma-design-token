'use client';

import { CssBaseline } from '@mui/material';
import type { ReactNode } from 'react';

export default function Providers({ children }: { children: ReactNode }) {
  return <><CssBaseline />{children}</>;
}
