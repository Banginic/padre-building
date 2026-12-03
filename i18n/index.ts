"use client";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Auth=================================================================================
import authEn from "@/features/auth/locales/en.json";
import authFr from "@/features/auth/locales/fr.json";

// Components============================================================================
import ComponentsEn from "@/components/locales/en.json";
import ComponentsFr from "@/components/locales/fr.json";

// Projects============================================================================
import projectEn from "@/features/projects/locales/en.json";
import projectFr from "@/features/projects/locales/fr.json";

// Partners============================================================================
import partnerEn from "@/features/partners/locales/en.json";
import partnerFr from "@/features/partners/locales/fr.json";

// Employees=============================================================================
import employeesEn from "@/features/employees/locales/en.json";
import employeesFr from "@/features/employees/locales/fr.json";

// Sidebar===============================================================================
import sidebarEn from "@/features/navigation/locales/en.json";
import sidebarFr from "@/features/navigation/locales/fr.json";

// Dashboard=============================================================================
import dashboardEn from "@/features/dashboard/locales/en.json";
import dashboardFr from "@/features/dashboard/locales/fr.json";

import productsEn from "@/features/products/locales/en.json";
import productsFr from "@/features/products/locales/fr.json";

import messagesEn from "@/features/contact/locales/en.json";
import messagesFr from "@/features/contact/locales/fr.json";

import newsEn from "@/features/news/locales/en.json";
import newsFr from "@/features/news/locales/fr.json";

import blogEn from "@/features/blogs/locales/en.json";
import blogFr from "@/features/blogs/locales/fr.json";

import galleryEn from "@/features/gallery/locales/en.json";
import galleryFr from "@/features/gallery/locales/fr.json";

import categoryEn from "@/features/categories/locales/en.json";
import categoryFr from "@/features/categories/locales/fr.json";

import testimonialEn from "@/features/testimonials/locales/en.json";
import testimonialFr from "@/features/testimonials/locales/fr.json";

import settingsEn from "@/features/settings/locales/en.json";
import settingsFr from "@/features/settings/locales/fr.json";

import cartEn from "@/features/checkout/locales/en.json";
import cartFr from "@/features/checkout/locales/fr.json";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      auth: authEn,
      employees: employeesEn,
      components: ComponentsEn,
      sidebar: sidebarEn,
      partners: partnerEn,
      dashboard: dashboardEn,
      products: productsEn,
      messages: messagesEn,
      news: newsEn,
      blogs: blogEn,
      projects: projectEn,
      gallery: galleryEn,
      category: categoryEn,
      testimonials: testimonialEn,
      settings: settingsEn,
      cart: cartEn,
    },
    fr: {
      employees: employeesFr,
      auth: authFr,
      components: ComponentsFr,
      sidebar: sidebarFr,
      partners: partnerFr,
      dashboard: dashboardFr,
      products: productsFr,
      messages: messagesFr,
      news: newsFr,
      projects: projectFr,
      blogs: blogFr,
      gallery: galleryFr,
      category: categoryFr,
      testimonials: testimonialFr,
      settings: settingsFr,
      cart: cartFr,
    },
  },

  lng: "fr",
  fallbackLng: "fr",

  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
