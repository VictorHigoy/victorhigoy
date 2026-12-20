import { profile } from "@/content/portfolio";

export default function ResumeLink({ children }: { children: React.ReactNode }) {
  return (
    <a href={profile.resume} className="text-link" download>
      {children}
      <span className="sr-only"> (Word document)</span>
      <span aria-hidden="true">↓</span>
    </a>
  );
}
