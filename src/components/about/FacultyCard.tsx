import { Card } from "@/components/ui/Card";
import type { Faculty } from "@/types/database";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

interface FacultyCardProps {
  member: Faculty;
}

export function FacultyCard({ member }: FacultyCardProps) {
  return (
    <Card className="p-5 text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
        {member.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.image_url}
            alt={member.name}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          initials(member.name)
        )}
      </div>
      <h3 className="mt-4 font-display font-semibold text-foreground">{member.name}</h3>
      {member.qualification && (
        <p className="mt-1 text-sm font-medium text-primary">{member.qualification}</p>
      )}
      {member.subject && (
        <p className="text-sm text-muted">{member.subject}</p>
      )}
      {member.bio && (
        <p className="mt-3 text-sm text-muted">{member.bio}</p>
      )}
    </Card>
  );
}
