import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="container-page py-32 text-center">
      <p className="text-[11px] uppercase tracking-widerish text-clinic-600">
        404 · Not found
      </p>
      <h1 className="mt-3 text-4xl font-semibold text-ink-900">
        ไม่พบหน้าที่คุณค้นหา
      </h1>
      <p className="mt-4 text-sm text-silver-500">
        ลิงก์อาจไม่ถูกต้อง หรือเนื้อหาถูกย้าย
      </p>
      <Link to="/" className="mt-8 inline-flex btn-ghost">
        <ArrowLeft size={16} /> กลับหน้าแรก
      </Link>
    </section>
  );
}
