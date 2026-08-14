export default function BrandPanel() {
  return (
    <div className="absolute left-[25px] top-[25px] h-[1030px] w-[900px] overflow-hidden rounded-[15px] bg-black">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/login/bg-glow.png"
        alt=""
        className="absolute left-0 top-[-327px] h-[1600px] w-[900px] object-cover"
      />

      <div className="absolute left-[53px] top-[51px] h-[64px] w-[240px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/login/orchid-logo.png"
          alt="Orchid"
          className="absolute left-[-9.9%] top-[-178.83%] h-[446.72%] w-[120%] max-w-none"
        />
      </div>

      <p className="absolute left-[547px] top-[51px] whitespace-pre font-encode text-[29.621px] font-semibold tracking-[-0.8886px] text-white">
        {"AI  ORCHESTRATOR"}
      </p>
      <p className="absolute left-[668px] top-[59px] whitespace-nowrap font-script text-[87.875px] tracking-[-2.6362px] text-white">
        for
      </p>
      <p className="absolute left-[668px] top-[126px] whitespace-nowrap font-encode text-[29.621px] font-semibold tracking-[-0.8886px] text-white">
        DESIGNERS
      </p>

      <div className="absolute left-[845px] top-[209px] w-[285px] -translate-x-full text-right font-pretendard text-[25px] font-semibold leading-normal text-white">
        <p className="mb-0">Connecting your AI tools</p>
        <p>
          <span className="font-medium text-white/50">has never been</span>
          <span> easier.</span>
        </p>
      </div>

      <p className="absolute left-[609px] top-[887px] font-pretendard text-[20px] font-semibold text-white">
        Questions?
      </p>
      <p className="absolute left-[609px] top-[930px] font-pretendard text-[18px] text-white">
        <span className="text-white/50">Reach us at </span>
        <span>info@orchid.kr or</span>
      </p>
      <p className="absolute left-[609px] top-[958px] font-pretendard text-[18px] text-white">
        <span className="text-white/50">call </span>
        <span>+82 01 2345 678</span>
      </p>
    </div>
  );
}
