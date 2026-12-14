import type { CatalogPagesContent } from "@/content/types";

const breadcrumbs = {
  parentBrand: "SAH Human",
  parentHref: "/sah-human",
} as const;

export const catalogPagesEn: CatalogPagesContent = {
  coachesGroup: {
    title: "Group Coaching",
    lead: "Register your interest and our team will contact you with available groups and schedules.",
    breadcrumbCurrent: "Group Coaching",
    breadcrumbs,
    formTitle: "Register Your Interest",
    formIntro:
      "Choose a programme and share your details. There is no financial commitment at this stage.",
    form: {
      programLegend: "Which programme interests you?",
      programRequired: "Please select a programme.",
      fullName: "Full Name *",
      fullNamePlaceholder: "Jane Smith",
      email: "Email Address *",
      phone: "Phone Number",
      organisation: "Organisation / Company",
      organisationPlaceholder: "Your employer (optional)",
      goals: "What do you hope to achieve?",
      goalsPlaceholder: "Share your goals briefly…",
      consent: "By submitting you agree to being contacted by the SAH team.",
      submit: "Submit Request",
      submitting: "Sending…",
      successTitle: "Thank you for your interest!",
      successBody:
        "We've received your request. Our team will contact you within 1-2 business days with available group schedules.",
    },
    programs: [
      {
        id: "leadership",
        title: "Leadership Accelerator",
        desc: "6-week group programme for mid-to-senior managers.",
      },
      {
        id: "founders",
        title: "Founders Circle",
        desc: "Peer coaching cohort for early-stage founders.",
      },
      {
        id: "women",
        title: "Women in Leadership",
        desc: "Empowering Saudi women to lead with confidence.",
      },
      {
        id: "wellbeing",
        title: "Team Wellbeing Series",
        desc: "Four sessions on resilience, energy, and belonging.",
      },
    ],
  },
};

export const catalogPagesAr: CatalogPagesContent = {
  coachesGroup: {
    title: "التدريب الجماعي",
    lead: "سجّل اهتمامك وسيتواصل معك فريقنا لمشاركتك المجموعات والجداول المتاحة.",
    breadcrumbCurrent: "التدريب الجماعي",
    breadcrumbs,
    formTitle: "سجّل اهتمامك",
    formIntro:
      "اختر البرنامج الذي يناسبك وأكمل بياناتك. لا يوجد التزام مالي في هذه المرحلة.",
    form: {
      programLegend: "اختر البرنامج الذي يناسبك:",
      programRequired: "يرجى اختيار برنامج.",
      fullName: "الاسم الكامل *",
      fullNamePlaceholder: "محمد الأحمد",
      email: "البريد الإلكتروني *",
      phone: "رقم الجوال",
      organisation: "الجهة / الشركة",
      organisationPlaceholder: "اسم جهتك (اختياري)",
      goals: "ما الذي تأمل في تحقيقه؟",
      goalsPlaceholder: "شاركنا أهدافك بشكل مختصر...",
      consent: "بإرسال هذا النموذج توافق على التواصل معك من قبل فريق سعة.",
      submit: "أرسل طلبي",
      submitting: "جارٍ الإرسال...",
      successTitle: "شكراً لاهتمامك!",
      successBody:
        "استلمنا طلبك وسيتواصل معك فريقنا خلال 1-2 يوم عمل لمشاركتك الجداول المتاحة.",
    },
    programs: [
      {
        id: "leadership",
        title: "مسرّع القيادة",
        desc: "برنامج جماعي لمدة 6 أسابيع للمدراء.",
      },
      {
        id: "founders",
        title: "دائرة المؤسسين",
        desc: "مجموعة تدريب أقران للمؤسسين في المراحل المبكرة.",
      },
      {
        id: "women",
        title: "المرأة في القيادة",
        desc: "تمكين المرأة السعودية من القيادة بثقة.",
      },
      {
        id: "wellbeing",
        title: "سلسلة رفاه الفريق",
        desc: "أربع جلسات حول المرونة والطاقة والانتماء.",
      },
    ],
  },
};
