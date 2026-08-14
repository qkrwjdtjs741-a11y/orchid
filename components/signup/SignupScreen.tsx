import BrandPanel from "@/components/login/BrandPanel";
import SignupForm from "@/components/signup/SignupForm";

export default function SignupScreen() {
  return (
    <div className="flex h-screen w-screen items-center justify-center overflow-hidden bg-white">
      <div
        className="relative shrink-0 bg-white"
        style={{
          width: "1920px",
          height: "1080px",
          transform: "scale(min(calc(100vw / 1920px), calc(100vh / 1080px)))",
        }}
      >
        <BrandPanel />
        <SignupForm />
      </div>
    </div>
  );
}
