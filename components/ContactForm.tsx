"use client";

import { Mail, MessageCircle, Phone, Send, X } from "lucide-react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";

type ContactFormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

type ApiResponse =
  | { ok: true; message: string }
  | { ok: false; message: string };

const initialState: ContactFormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export interface ContactFormProps {
  onClose: () => void;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [notice, setNotice] = useState<null | { type: "success" | "error"; text: string }>(
    null,
  );

  const isFormValid = useMemo(() => {
    return (
      form.firstName.trim().length > 0 &&
      form.lastName.trim().length > 0 &&
      isValidEmail(form.email) &&
      form.phone.trim().length > 0 &&
      form.message.trim().length > 0
    );
  }, [form]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isFormValid || isLoading) return;

    setIsLoading(true);
    setNotice(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${form.firstName.trim()} ${form.lastName.trim()}`.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      const data = (await res.json()) as ApiResponse;
      if (!res.ok || !data.ok) {
        setNotice({
          type: "error",
          text: data.message || "Gửi thất bại. Vui lòng thử lại.",
        });
        return;
      }

      setNotice({ type: "success", text: "Gửi thành công! Chúng tôi sẽ liên hệ sớm." });
      setForm(initialState);
    } catch {
      setNotice({ type: "error", text: "Có lỗi xảy ra. Vui lòng thử lại." });
    } finally {
      setIsLoading(false);
      window.setTimeout(() => setNotice(null), 4000);
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-form-title"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <motion.div
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white shadow-2xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
          aria-label="Đóng form"
        >
          <X size={22} />
        </button>

        <div className="grid h-full grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          {/* Left - Form */}
          <div className="flex flex-col px-5 py-4 sm:px-6 sm:py-5">
            <div className="mb-4 pr-6 sm:pr-8">
              <h2
                id="contact-form-title"
                className="text-2xl sm:text-3xl font-black text-blue-900 uppercase tracking-tight"
              >
                Đăng ký tư vấn ngay
              </h2>
              <p className="mt-1.5 text-sm text-gray-600">
                Liên hệ với đội ngũ của chúng tôi để được hỗ trợ, tư vấn hoặc giải đáp thắc mắc.
              </p>
            </div>

            {notice && (
              <div
                className={[
                  "mb-4 rounded-2xl px-4 py-3 text-sm font-semibold shadow-sm",
                  notice.type === "success"
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-red-50 text-red-700 border border-red-200",
                ].join(" ")}
                role="status"
                aria-live="polite"
              >
                {notice.text}
              </div>
            )}

            <form onSubmit={onSubmit} className="space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-blue-900">
                    Tên <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={form.firstName}
                    onChange={(e) => setForm((p) => ({ ...p, firstName: e.target.value }))}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:bg-white focus:border-transparent focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập tên"
                    autoComplete="given-name"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-blue-900">
                    Họ <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={form.lastName}
                    onChange={(e) => setForm((p) => ({ ...p, lastName: e.target.value }))}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:bg-white focus:border-transparent focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập họ"
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-blue-900">
                  Địa Chỉ Email <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:bg-white focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập địa chỉ email của bạn"
                  autoComplete="email"
                  type="email"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-blue-900">
                  Số Điện Thoại <span className="text-red-500">*</span>
                </label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:bg-white focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập số điện thoại của bạn"
                  autoComplete="tel"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-blue-900">
                  Nội Dung Tin Nhắn <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  className="min-h-[90px] w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-150 focus:bg-white focus:border-transparent focus:ring-2 focus:ring-blue-500"
                  placeholder="Hãy cho chúng tôi biết chúng tôi có thể giúp gì cho bạn..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={!isFormValid || isLoading}
                className={[
                  "w-full rounded-2xl px-5 py-3 font-extrabold text-white transition-all duration-150 cursor-pointer",
                  "bg-gradient-to-r from-blue-600 to-blue-800 shadow-lg",
                  "hover:scale-[1.02] hover:brightness-110 hover:shadow-xl",
                  "disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:brightness-100",
                ].join(" ")}
              >
                <span className="inline-flex items-center justify-center gap-2">
                  {isLoading ? "Đang gửi..." : "Gửi Liên Hệ"}
                  <Send size={18} />
                </span>
              </button>
            </form>
          </div>

          {/* Right - Contact Info */}
          <div className="flex flex-col justify-between bg-blue-900 px-6 py-6 text-white sm:px-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                Kết nối trực tiếp
              </p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">Liên hệ với chúng tôi</h3>
              <p className="mt-2 text-sm text-blue-100">
                Nói chuyện với đội ngũ thân thiện của chúng tôi qua các kênh sau.
              </p>

              <ul className="mt-5 space-y-3.5 text-sm">
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700/60 text-blue-100">
                    <Phone size={20} />
                  </span>
                  <a
                    className="font-semibold text-white underline-offset-4 hover:text-blue-100 hover:underline"
                    href="tel:0907485555"
                  >
                    0907 48 5555
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700/60 text-blue-100">
                    <MessageCircle size={20} />
                  </span>
                  <a
                    className="font-semibold text-white underline-offset-4 hover:text-blue-100 hover:underline"
                    href="https://zalo.me/0907485555"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Nhắn tin qua Zalo
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-700/60 text-blue-100">
                    <Mail size={20} />
                  </span>
                  <a
                    className="font-semibold text-white underline-offset-4 hover:text-blue-100 hover:underline break-all"
                    href="mailto:contact@ntkservices.com"
                  >
                    contact@ntkservices.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-6 rounded-2xl bg-blue-800/70 p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-blue-100">
                  <Send size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold">Phản hồi nhanh</div>
                  <div className="mt-1 text-xs text-blue-100/90">
                    Chúng tôi thường phản hồi trong vòng 24 giờ làm việc.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
