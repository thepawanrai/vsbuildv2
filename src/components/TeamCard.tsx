import type { TeamMember } from '../data/team';
import { SmartImage } from './SmartImage';

export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="group bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 rounded-[24px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--brand-accent)] hover:shadow-[0_20px_44px_-18px_rgba(11,11,15,0.16)] flex flex-col">
      <div className="relative aspect-[4/5] bg-[#23242A] overflow-hidden">
        <SmartImage
          src={member.image}
          alt={member.imageAlt}
          width={1080}
          height={1350}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1 bg-[var(--brand-accent)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#2F3033] dark:text-[#D1D5DB] mb-1.5">
          <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#0B0B0F] dark:text-white">
            <span className="w-2 h-2 rounded-full bg-[var(--brand-accent)]" />
            {member.role}
          </span>
          {member.experienceBadge && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#3A3B40] dark:text-[#D1D5DB]">
                {member.experienceBadge}
              </span>
            </>
          )}
        </div>
        <h3 className="text-xl font-bold text-[#0B0B0F] dark:text-white tracking-[-0.015em] mb-3">
          {member.name}
        </h3>
        <p className="text-sm text-[#2F3033] dark:text-[#D1D5DB] leading-relaxed">
          {member.description}
        </p>
      </div>
    </article>
  );
}
