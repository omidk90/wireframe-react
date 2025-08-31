import React, { useState } from "react";

const NavButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 rounded-xl border text-sm md:text-base ${
      active ? "bg-gray-200" : "bg-white hover:bg-gray-50"
    }`}
  >
    {label}
  </button>
);

const SectionBox = ({ title, children, className = "" }) => (
  <div className={`border-2 border-dashed rounded-2xl p-4 ${className}`}>
    <div className="text-xs uppercase tracking-wide mb-2 opacity-70">
      {title}
    </div>
    {children}
  </div>
);

const Header = () => (
  <div className="w-full border-b sticky top-0 bg-white/80 backdrop-blur z-10">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl border-2 border-dashed" />
        <div className="font-semibold">لوگو </div>
      </div>
      <div className="hidden md:flex gap-4 text-sm">
        <span className="px-2 py-1 rounded border">صفحه اصلی</span>
        <span className="px-2 py-1 rounded border">درباه ما</span>
        <span className="px-2 py-1 rounded border">محصولات</span>
        <span className="px-2 py-1 rounded border">ثبت سفارش</span>
        <span className="px-2 py-1 rounded border">تماس با ما</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="px-2 py-1 border rounded">FA</div>
        <div className="px-2 py-1 border rounded">EN</div>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <div className="border-t mt-10">
    <div className="max-w-6xl mx-auto px-4 py-6 grid md:grid-cols-3 gap-6 text-sm">
      <SectionBox title="فوتر / اطلاعات تماس">
        <div className="h-16 bg-gray-50 rounded" />
        <div className="mt-2 text-xs opacity-70">
          آدرس، تلفن، شبکه‌های اجتماعی
        </div>
      </SectionBox>
      <SectionBox title="لینک‌های سریع">
        <ul className="space-y-2">
          <li className="h-6 bg-gray-50 rounded" />
          <li className="h-6 bg-gray-50 rounded" />
          <li className="h-6 bg-gray-50 rounded" />
        </ul>
      </SectionBox>
      <SectionBox title="عضویت خبرنامه">
        <div className="h-10 bg-gray-50 rounded" />
        <div className="text-xs opacity-70 mt-2">فرم ایمیل ساده</div>
      </SectionBox>
    </div>
  </div>
);

const HomeView = () => (
  <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <SectionBox title="هیرو / پیام اصلی">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="h-40 md:h-56 bg-gray-50 rounded" />
        <div className="space-y-3">
          <div className="h-8 bg-gray-50 rounded" />
          <div className="h-6 bg-gray-50 rounded w-3/4" />
          <div className="h-6 bg-gray-50 rounded w-2/3" />
          <div className="h-10 bg-gray-100 rounded flex items-center justify-center text-xs">
            هیرو سایت شامل عکس٬ متن و دکمه تماس
          </div>
        </div>
      </div>
    </SectionBox>

    <SectionBox title="دسته‌بندی محصولات (رد‌ه‌ها)">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-24 bg-gray-50 rounded flex items-center justify-center text-xs"
          >
            کارت دسته {i + 1}
          </div>
        ))}
      </div>
    </SectionBox>

    <SectionBox title="محصولات شاخص (۳–۶ قلم)">
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border rounded-xl p-3 space-y-3">
            <div className="h-28 bg-gray-50 rounded" />
            <div className="h-5 bg-gray-50 rounded w-3/4" />
            <div className="h-4 bg-gray-50 rounded w-1/2" />
            <div className="h-8 bg-gray-100 rounded flex items-center justify-center text-xs">
              CTA: مشاهده
            </div>
          </div>
        ))}
      </div>
    </SectionBox>

    <SectionBox title="رزومه شرکت / مزیت‌ها">
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-24 bg-gray-50 rounded" />
        ))}
      </div>
    </SectionBox>

    <SectionBox title="آخرین مقالات (برای سئو)">
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-3 border rounded-xl p-3">
            <div className="h-20 bg-gray-50 rounded" />
            <div className="h-5 bg-gray-50 rounded w-3/4" />
            <div className="h-4 bg-gray-50 rounded w-2/3" />
          </div>
        ))}
      </div>
    </SectionBox>
  </div>
);

const ProductsView = () => (
  <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <SectionBox title="فیلتر و جستجو">
      <div className="grid md:grid-cols-4 gap-3">
        <div className="h-10 bg-gray-50 rounded" />
        <div className="h-10 bg-gray-50 rounded" />
        <div className="h-10 bg-gray-50 rounded" />
        <div className="h-10 bg-gray-50 rounded" />
      </div>
    </SectionBox>

    <SectionBox title="لیست محصولات">
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="border rounded-xl p-3 space-y-3">
            <div className="h-28 bg-gray-50 rounded" />
            <div className="h-5 bg-gray-50 rounded w-3/4" />
            <div className="h-4 bg-gray-50 rounded w-2/3" />
            <div className="flex gap-2">
              <div className="h-8 flex-1 bg-gray-100 rounded text-xs flex items-center justify-center">
                جزئیات
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionBox>
  </div>
);

const ProductDetailView = () => (
  <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
    <SectionBox title="صفحه تکی محصول">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="h-64 bg-gray-50 rounded" />
        <div className="space-y-3">
          <div className="h-8 bg-gray-50 rounded w-2/3" />
          <div className="h-6 bg-gray-50 rounded w-1/2" />
          <div className="h-24 bg-gray-50 rounded" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-10 bg-gray-100 rounded flex items-center justify-center text-xs">
              دریافت کاتالوگ
            </div>
            <div className="h-10 bg-gray-100 rounded flex items-center justify-center text-xs">
              افزودن به سفارش
            </div>
          </div>
        </div>
      </div>
    </SectionBox>
    <SectionBox title="جدول مشخصات فنی">
      <div className="h-40 bg-gray-50 rounded" />
    </SectionBox>
    <SectionBox title="محصولات مرتبط">
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-24 bg-gray-50 rounded" />
        ))}
      </div>
    </SectionBox>
  </div>
);
const AboutView = () => (
  <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
    <SectionBox title="درباره ما">
      <div className="h-24 bg-gray-50 rounded mb-3" />
      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-28 bg-gray-50 rounded" />
        ))}
      </div>
    </SectionBox>
  </div>
);

const OrderFormView = () => (
  <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
    <SectionBox title="ثبت سفارش">
      <div className="grid md:grid-cols-2 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 bg-gray-50 rounded" />
        ))}
      </div>
      <div className="h-24 bg-gray-50 rounded mt-3" />
      <div className="h-10 w-40 bg-gray-100 rounded mt-4 flex items-center justify-center text-xs">
        ثبت سفارش
      </div>
      <div className="text-xs opacity-70 mt-2">
        توضیح: امکان انتخاب محصول/کد، واحد اندازه
      </div>
    </SectionBox>
  </div>
);

const ContactView = () => (
  <div className="max-w-5xl mx-auto px-4 py-6 space-y-4">
    <SectionBox title="تماس با ما">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="h-10 bg-gray-50 rounded" />
          <div className="h-10 bg-gray-50 rounded" />
          <div className="h-24 bg-gray-50 rounded" />
          <div className="h-10 w-36 bg-gray-100 rounded flex items-center justify-center text-xs">
            ارسال پیام
          </div>
        </div>
        <div className="h-56 bg-gray-50 rounded" />
      </div>
      <div className="text-xs opacity-70 mt-2">
        آدرس: سعادت‌آباد ... (جای‌نما)
      </div>
    </SectionBox>
  </div>
);

export default function WireframeJLA() {
  const [view, setView] = useState("home");
  const views = [
    { key: "home", label: "صفحه اصلی", comp: <HomeView /> },
    { key: "about", label: "درباره ما", comp: <AboutView /> },
    { key: "products", label: "محصولات", comp: <ProductsView /> },
    { key: "product", label: "تکی محصول", comp: <ProductDetailView /> },
    { key: "order", label: "ثبت سفارش", comp: <OrderFormView /> },
    { key: "contact", label: "تماس", comp: <ContactView /> },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-white text-gray-900">
      <Header />

      <div className="max-w-6xl mx-auto px-4 mt-4">
        <div className="flex flex-wrap gap-2">
          {views.map((v) => (
            <NavButton
              key={v.key}
              label={v.label}
              active={view === v.key}
              onClick={() => setView(v.key)}
            />
          ))}
        </div>
      </div>

      <main>{views.find((v) => v.key === view)?.comp}</main>

      <Footer />

      <div className="max-w-6xl mx-auto px-4 py-8 text-xs opacity-60">
        این یک وایرفریم Low-Fi است؛ رنگ‌ها، تایپوگرافی و تصاویر نهایی نیستند.
        هدف فقط تأیید ساختار و چیدمان است.
      </div>
    </div>
  );
}
