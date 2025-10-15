import Image from 'next/image';
import React from 'react';

interface CloseButtonProps {
  onClick: () => void;
  className?: string;
}

/**
 * CloseButton component
 * -----------------------
 *
 * A small icon button used to remove a city card from the weather list.
 *
 * - Uses an SVG "close" icon for better visual clarity.
 * - Stops event propagation to prevent triggering the parent card flip
 *   when the button is clicked.
 * - Accepts an optional `className` for flexible styling.
 */

export function CloseButton({ onClick, className }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={className}
      data-testid="close-button"
    >
      <Image src="/icons/close.svg" alt="close" width={20} height={20} priority />
    </button>
  );
}
