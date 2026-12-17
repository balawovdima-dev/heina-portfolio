"use client";

/**
 * Thesis review (rendered by app/review/page.tsx), ported from the static review.html
 * export: English translation, original in Ukrainian and the scan, switched by tabs.
 * The URL hash (#en, #ua, #scan) picks the tab, so the home page can link straight to one.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import "./review.css";

type Tab = "en" | "ua" | "scan";
const TABS: { id: Tab; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ua", label: "Original · UA" },
  { id: "scan", label: "Scan" },
];
const isTab = (v: string): v is Tab => TABS.some((t) => t.id === v);

export default function Review() {
  const [tab, setTab] = useState<Tab>("en");

  // Pick the tab from the URL hash on load and on in-page hash changes.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1);
      if (isTab(h)) setTab(h);
    };
    fromHash();
    // The hash also matches a panel id, so the browser jumps past the tabs: start at the top.
    window.scrollTo(0, 0);
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const show = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", `#${t}`);
  };

  return (
    <>
      <header>
        <Link className="brand" href="/">
          <i />
          V.HEINA
        </Link>
        <Link href="/#review">← Back to portfolio</Link>
      </header>

      <main>
        <div className="tabs" role="tablist" aria-label="Review version">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              aria-controls={t.id}
              className={tab === t.id ? "on" : undefined}
              onClick={() => show(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* ENGLISH */}
        <article className="letter" id="en" role="tabpanel" hidden={tab !== "en"}>
          <div className="head">
            <h2>Review</h2>
            <p>of the bachelor&apos;s qualification thesis of</p>
            <b>Veronika Vitaliivna Heina</b>
            <p>Specialty: Computer Science · Lumières diploma project</p>
          </div>
          <p className="t">
            During the work, the student demonstrated{" "}
            <mark>
              a high level of professional training, independence in decision-making and the ability to apply
              modern approaches to designing digital products.
            </mark>
          </p>
          <p className="t">
            Particularly noteworthy is the comprehensive approach to the solution, which is based not only on the
            visual design of the interface but also on <mark>prior analysis of user needs, behavioural scenarios</mark>{" "}
            and the specifics of interaction with the information system. The research made it possible to formulate
            well-grounded requirements for the product structure and to improve the effectiveness of user
            interaction. The use of modern UX/UI design methodologies aimed at creating convenient and scalable
            digital systems should also be noted.
          </p>
          <p className="t">
            The design system and set of interface components demonstrate{" "}
            <mark>an understanding of the principles of reuse, standardisation and maintainability</mark> of software
            products at the stage of further implementation. Anticipating different interaction states of elements,
            responsiveness and the logic of interface behaviour shows a comprehensive approach to designing the
            information system.
          </p>
          <p className="t">
            The results of the work have practical value. The thesis meets the established requirements for
            bachelor-level work, has a practical orientation and deserves a high grade.
          </p>
          <p className="t">
            I believe that Veronika Vitaliivna Heina deserves to be awarded a Bachelor&apos;s degree in Computer
            Science, and the thesis deserves the grade <mark>“excellent” (100 points).</mark>
          </p>
          <div className="sign">
            <span className="mono">Supervisor: T. O. Sudavna</span>
            <span className="grade">
              <b>Excellent</b> · 100 / 100
            </span>
          </div>
          <p className="note mono">English translation of the original review in Ukrainian</p>
        </article>

        {/* UKRAINIAN */}
        <article className="letter" id="ua" lang="uk" role="tabpanel" hidden={tab !== "ua"}>
          <div className="head">
            <h2>Рецензія</h2>
            <p>на кваліфікаційну роботу здобувачки першого (бакалаврського) рівня вищої освіти</p>
            <b>Гейна Вероніка Віталіївна</b>
            <p>за спеціальністю «Комп’ютерні науки»</p>
          </div>
          <p className="t">
            У процесі виконання роботи здобувачка продемонструвала високий рівень професійної підготовки,
            самостійність у прийнятті рішень та здатність застосовувати сучасні підходи до проєктування цифрових
            продуктів.
          </p>
          <p className="t">
            Особливої уваги заслуговує комплексний підхід до створення рішення, що базується не лише на візуальному
            оформленні інтерфейсу, а й на попередньому аналізі користувацьких потреб, поведінкових сценаріїв та
            особливостей взаємодії з інформаційною системою. Проведене дослідження дозволило сформувати обґрунтовані
            вимоги до структури продукту та підвищити ефективність користувацької взаємодії. Позитивно слід
            відзначити використання сучасних методологій UX/UI-проєктування, орієнтованих на створення зручних та
            масштабованих цифрових систем.
          </p>
          <p className="t">
            Розроблена дизайн-система та набір інтерфейсних компонентів демонструють розуміння принципів повторного
            використання, стандартизації та підтримки програмних продуктів на етапі подальшої реалізації.
            Передбачення різних станів взаємодії елементів, адаптивності та логіки поведінки інтерфейсу свідчить про
            комплексний підхід до проєктування інформаційної системи.
          </p>
          <p className="t">
            Результати роботи мають практичну цінність. Кваліфікаційна робота відповідає встановленим вимогам до
            робіт бакалаврського рівня вищої освіти, має практичну спрямованість та заслуговує на високу оцінку.
          </p>
          <p className="t">
            Вважаю, що здобувачка Гейна Вероніка Віталіївна заслуговує на присвоєння ступеня бакалавра за
            спеціальністю «Комп’ютерні науки», а кваліфікаційна робота — на оцінку «відмінно» (100 балів).
          </p>
          <div className="sign">
            <span className="mono">Керівник: Судавна Т. О.</span>
            <span className="grade">
              <b>Відмінно</b> · 100 / 100
            </span>
          </div>
        </article>

        {/* SCAN */}
        <div className="scan" id="scan" role="tabpanel" hidden={tab !== "scan"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/review.jpg" alt="Scan of the original review in Ukrainian" />
        </div>

        <Link className="back" href="/#review">
          ← Back to portfolio
        </Link>
      </main>
    </>
  );
}
