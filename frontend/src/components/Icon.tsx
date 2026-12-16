import type { ReactNode } from "react";

type IconName = "check" | "logout" | "add" | "edit" | "delete";

export function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    check: <>
      <circle cx="10" cy="10" r="8" />
      <path d="m6.5 10 2.2 2.2 4.8-4.8" />
    </>,
    logout: <>
      <path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8" />
      <path d="M12 6l4 4-4 4M16 10H7" />
    </>,
    add: <path d="M10 4v12M4 10h12" />,
    edit: <>
      <path d="m12.5 4.5 3 3M4 16l3.2-.7L16 6.5 13.5 4 4.7 12.8 4 16Z" />
    </>,
    delete: <>
      <path d="M4.5 6h11M8 6V4h4v2m2 0-.7 10H6.7L6 6" />
      <path d="M8.5 9v4M11.5 9v4" />
    </>,
  };

  return (
    <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}
