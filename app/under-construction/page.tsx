import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, Wrench, MessageCircle } from "lucide-react";
import NewSectionEyebrow from "../components/NewSectionEyebrow";
import styles from "./page.module.css";

export default function UnderConstructionPage() {
  return (
    <div className={styles.pageContainer} data-under-construction="true">
      <div className={styles.topAccentBar} aria-hidden="true" />

      <div className={styles.watermarkWrapper} aria-hidden="true">
        <Image
          src="/logo/micasalogo.svg"
          alt=""
          width={520}
          height={520}
          className={styles.watermarkImage}
        />
      </div>

      {/* Header */}
      <header className={styles.header}>
        <Image
          src="/logo/logowithblacktext.svg"
          alt="MICASA Doors"
          width={185}
          height={42}
          className={styles.logo}
          priority
        />

        <div className={styles.statusPill}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>Site Update in Progress</span>
        </div>
      </header>

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.eyebrowWrap}>
          <NewSectionEyebrow
            label="UNDER CONSTRUCTION"
            icon={<Wrench size={14} strokeWidth={2.5} />}
          />
        </div>

        <h1 className={styles.title}>
          We are crafting a{" "}
          <span className={styles.highlight}>better experience.</span>
        </h1>

        <p className={styles.subtitle}>
          The MICASA Doors digital showroom is currently under construction as we
          prepare new product showcases and architectural specifications. Our
          manufacturing and project teams remain fully operational for all door,
          frame, and fire-rated requirements.
        </p>

        {/* Direct Contact Grid */}
        <div className={styles.contactGrid}>
          <div className={styles.contactCard}>
            <div className={styles.cardHeader}>
              <Phone size={14} strokeWidth={2.2} />
              <span>Call Us</span>
            </div>
            <a
              href="tel:+919833099888"
              className={`${styles.cardValue} ${styles.cardValueLink}`}
            >
              +91 98330 99888
            </a>
            <p className={styles.cardHint}>
              Direct line for project inquiries and quotations.
            </p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardHeader}>
              <Mail size={14} strokeWidth={2.2} />
              <span>Email Us</span>
            </div>
            <a
              href="mailto:maheshtimber1985@gmail.com"
              className={`${styles.cardValue} ${styles.cardValueLink}`}
            >
              maheshtimber1985@gmail.com
            </a>
            <p className={styles.cardHint}>
              Share BOQs, door schedules, or custom specifications.
            </p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardHeader}>
              <MapPin size={14} strokeWidth={2.2} />
              <span>Locations</span>
            </div>
            <p className={styles.cardValue}>Mumbai &amp; Gandhidham</p>
            <p className={styles.cardHint}>
              Head Office: Sakinaka, Mumbai · Plant: Gandhidham, Gujarat
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className={styles.actionsRow}>
          <a
            href="https://wa.me/919833099888?text=Hi%20MICASA%20Doors%2C%20I%20would%20like%20to%20inquire%20about%20your%20precision%20engineered%20doors%20and%20frames."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryBtn}
          >
            <MessageCircle size={17} />
            <span>Chat on WhatsApp</span>
          </a>

          <a href="tel:+919833099888" className={styles.secondaryBtn}>
            <Phone size={17} />
            <span>Call +91 98330 99888</span>
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <span>© 2026 Micasa Doors Pvt. Ltd. All rights reserved.</span>
        <span className={styles.footerMono}>
          Engineered Precision · Timeless Woodcraft
        </span>
      </footer>
    </div>
  );
}
