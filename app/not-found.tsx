import Link from "next/link";
import MainLayout from "@/app/components/layout/MainLayout";
import { ArrowLeft, Home } from "lucide-react";
import BrandLogo from "@/app/components/common/BrandLogo";

export default function NotFound() {
  return (
    <MainLayout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-md w-full bg-[#142A38] border border-[#AAB7A6]/20 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#102330] border border-[#AAB7A6]/20 flex items-center justify-center mx-auto mb-6">
            <BrandLogo variant="mark" size="md" />
          </div>

          <p className="font-mono text-xs uppercase tracking-widest text-[#AAB7A6] mb-2">
            Error 404
          </p>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0EED9] mb-3">
            Route Not Found
          </h1>

          <p className="text-sm text-[#AAB7A6] leading-relaxed mb-6 font-mono">
            $ cd /destination<br />
            bash: cd: no such file or directory
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="group liquid-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#E2DFC8] active:bg-[#E2DFC8] transition-colors text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
            >
              <Home size={16} />
              Return Home
            </Link>
            <Link
              href="/projects"
              className="group liquid-btn min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#102330]/75 text-[#F0EED9] border border-[#AAB7A6]/35 rounded-xl hover:bg-[#142A38] hover:border-[#F0EED9] active:bg-[#142A38] active:border-[#F0EED9] transition-colors text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0EED9]"
            >
              <ArrowLeft size={16} />
              Browse Projects
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
