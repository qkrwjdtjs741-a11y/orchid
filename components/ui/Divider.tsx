export default function Divider({ label }: { label: string }) {
  return (
    <div className="flex h-[18px] w-[479px] items-center justify-between">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/login/divider.svg" alt="" className="h-px w-[215px]" />
      <span className="font-pretendard text-[15px] text-black">{label}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/login/divider.svg" alt="" className="h-px w-[215px]" />
    </div>
  );
}
