import styles from './WeatherCard.module.scss';

interface UpdateButtonProps {
  onClick: () => void;
  className?: string;
}

/**
 * UpdateButton component
 * -----------------------
 *
 * A small reusable button that triggers weather data refresh.
 *
 * - Stops click event propagation to prevent card flip
 *   when the button is clicked inside the WeatherCard.
 * - Accepts an optional custom class for styling.
 */

export function UpdateButton({ onClick, className }: UpdateButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`${styles.card__updateButton} ${className ?? ''}`}
      data-testid="update-button"
    >
      Update
    </button>
  );
}
