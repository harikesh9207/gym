"use client";

import React from "react";
import Image from "next/image";
import styles from "./Hero.module.css";
import { GYM_INFO } from "@/data/gymData";

interface HeroProps {
  onOpenBooking: (prefill?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        {/* Left: Text & Content */}
        <div className={styles.heroContent}>
          <div className={styles.challengeBadge}>
            <span className={styles.badgeHighlight}>FIT & FLEX</span>
            <span className={styles.badgeDivider}>•</span>
            <span>A better place to train</span>
          </div>

          <h1 className={styles.heroTitle}>
            Train for a <br />
            <span className="text-gradient">stronger</span> life.
          </h1>

          <p className={styles.heroDescription}>
            {GYM_INFO.name} brings thoughtful coaching, quality equipment, and room to move together. Find a routine that fits your life and keep building from there.
          </p>

          <div className={styles.heroActions}>
            <button
              onClick={() => onOpenBooking("7-Day Free Trial Pass")}
              className="btn btn-primary btn-lg"
            >
              <span>Start your free week</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>

            <a href="#programs" className="btn btn-secondary btn-lg">
              <span>Find your training</span>
            </a>
          </div>

          {/* Social Proof Avatars & Rating */}
          <div className={styles.heroProof}>
            <div className={styles.avatarGroup}>
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Athlete" className={styles.proofAvatar} />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Athlete" className={styles.proofAvatar} />
              <img src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=100&q=80" alt="Athlete" className={styles.proofAvatar} />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80" alt="Athlete" className={styles.proofAvatar} />
            </div>
            <div className={styles.proofText}>
              <div className={styles.stars}>
                {"★★★★★"}
              </div>
              <p>Rated <strong>4.9/5</strong> by 3,200+ dedicated athletes</p>
            </div>
          </div>
        </div>

        {/* Right: Visual Showcase with Floating Interactive Metric Badges */}
        <div className={styles.heroVisualWrapper}>
          <div className={styles.imageFrame}>
            <Image
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85"
              alt="Strength training floor with rows of gym equipment"
              width={650}
              height={750}
              priority
              className={styles.heroMainImage}
            />

            {/* Overlay Gradient */}
            <div className={styles.imageGradientOverlay}></div>

            <div className={styles.imageCaption}>
              <span>Strength</span>
              <span>Conditioning</span>
              <span>Recovery</span>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Stats Strip */}
      <div className={styles.statsStripWrapper}>
        <div className={`container ${styles.statsContainer}`}>
          {GYM_INFO.stats.map((stat, idx) => (
            <div key={idx} className={styles.statBox}>
              <div className={styles.statValue}>{stat.value}</div>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statSub}>{stat.highlight}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Hero;
