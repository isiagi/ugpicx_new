import { Header } from "@/components/header";
import { SiteFooter } from "@/components/site-footer";
import { SubmitPhotoForm } from "@/components/submit-photo-form";

export default function SubmitPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SubmitPhotoForm />
      <SiteFooter />
    </div>
  );
}
