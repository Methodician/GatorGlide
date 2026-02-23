import type { SVGProps } from 'react';

export function GatorLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>Gator Glide Logo</title>
      <path d="M12.25 10.75L15 3.75" />
      <path d="M9.5 14L4 15.5" />
      <path d="M15.5 15.5L18.25 14.5" />
      <path d="M13 19.5L12 16" />
      <path d="M8.5 4.5L7.25 8" />
      <path d="M18.5 9.5C18.5 12.2614 16.2614 14.5 13.5 14.5C10.7386 14.5 8.5 12.2614 8.5 9.5C8.5 6.73858 10.7386 4.5 13.5 4.5" />
      <path d="M13.5 4.5C14.0523 4.5 14.5 4.94772 14.5 5.5C14.5 6.05228 14.0523 6.5 13.5 6.5C12.9477 6.5 12.5 6.05228 12.5 5.5C12.5 4.94772 12.9477 4.5 13.5 4.5" />
      <path d="M21 16.5C21 19.2614 17.6421 21.5 13.5 21.5C9.35786 21.5 6 19.2614 6 16.5C6 13.7386 9.35786 11.5 13.5 11.5C14.7237 11.5 15.8643 11.7226 16.8778 12.1122" />
    </svg>
  );
}
