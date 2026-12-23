// Two sails separated by a caret-width gap, also used in the favicon.
export function PassageMark({ size = 28 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 40 40" fill="currentColor">
      <path d="M22 2C19 10 11 19 3 25l19-3V2Zm3 4v16l11 3L25 6ZM2 28h36l-7 6H10Z" />
      <path d="M4 37q6-2 12 0t12 0l8-1" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
