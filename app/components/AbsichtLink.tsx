'use client';

import Link from 'next/link';
import { useState, type ComponentProps } from 'react';

export function AbsichtLink(props: ComponentProps<typeof Link>) {
  const [absicht, setAbsicht] = useState(false);
  const { onMouseEnter, onTouchStart, onFocus, ...rest } = props;
  return (
    <Link
      {...rest}
      prefetch={absicht ? null : false}
      onMouseEnter={(e) => {
        setAbsicht(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setAbsicht(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setAbsicht(true);
        onFocus?.(e);
      }}
    />
  );
}
