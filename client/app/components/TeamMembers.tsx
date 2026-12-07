import Image from "next/image";
import { TeamMember } from "../types";

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-3.33 0-8 1.67-8 5v1h16v-1c0-3.33-4.67-5-8-5Z" />
    </svg>
  );
}

export default function TeamMembers({
  members,
  heading = "Team members",
}: {
  members: TeamMember[];
  heading?: string;
}) {
  return (
    <section>
      <h2 className="mb-6 text-[1.1rem] font-bold">{heading}</h2>
      {/* Spread out in a row when the sidebar stacks on small screens */}
      <ul className="grid list-none grid-cols-2 gap-x-2 gap-y-7 max-[720px]:mx-auto max-[720px]:max-w-[480px] max-[720px]:grid-cols-4">
        {members.map((member, i) => (
          <li key={i} className="flex flex-col items-center gap-[0.6rem]">
            <div className="relative flex size-11 items-center justify-center overflow-hidden rounded-full bg-[#bdbdbd] text-white">
              {member.avatar ? (
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              ) : (
                <PersonIcon />
              )}
            </div>
            <span className="text-xs leading-[1.3]">
              <strong>{member.name}</strong>
              <br />
              {member.role}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}