import { CalendarDays, Clock3, MapPin, Volume2 } from "lucide-react";
import { InvitationContent } from "@/data/invitation-content";

type Props = {
  content: InvitationContent;
};

export function EventDetails({ content }: Props) {
  const items = [
    {
      icon: CalendarDays,
      label: "Date",
      value: content.event.displayDate,
    },
    {
      icon: Clock3,
      label: "Time",
      value: content.event.time,
    },
    {
      icon: MapPin,
      label: "Venue",
      value: content.event.venue,
    },
    {
      icon: Volume2,
      label: "Dress Code",
      value: content.event.dressCode,
    },
  ];

  return (
    <section className="rounded-[28px] border border-[#ead8ca] bg-[#fffaf6] p-6 md:p-10">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-[22px] border border-[#eddccf] bg-white p-5 shadow-sm"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f3e4d8] text-[#8b5f4b]">
                <Icon size={20} />
              </div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#a4715b]">
                {item.label}
              </p>
              <p className="mt-2 text-sm leading-6 text-[#5d4033]">{item.value}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}