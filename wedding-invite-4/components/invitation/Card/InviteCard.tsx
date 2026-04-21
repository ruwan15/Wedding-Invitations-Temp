import { InviteCardFront } from "./InviteCardFront";
import { InvitationContent } from "@/data/invitation-content";

type Props = {
  content: InvitationContent;
};

export function InviteCard({ content }: Props) {
  return (
    <div className="h-full w-full rounded-[12px] bg-[#efe4f4] p-[10px] shadow-[0_20px_45px_rgba(80,50,110,0.10)]">
      <div className="h-full w-full rounded-[8px] border border-[#bca3d0] bg-[#f8f3fb] p-[8px]">
        <div className="h-full w-full rounded-[6px] border border-[#cab4da] p-[10px]">
          <InviteCardFront content={content} />
        </div>
      </div>
    </div>
  );
}