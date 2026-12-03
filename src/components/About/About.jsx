import React from "react";
import { motion } from "framer-motion";
import styles from "./About.module.css";

export const About = () => {
    // Varian animasi untuk efek stagger pada grid
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <section className={styles.container} id="about">
            <h2 className={styles.sectionTitle}>About</h2>
            
            <motion.div 
                className={styles.bentoGrid}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: "some" }}
            >
                {/* Kartu 1: Bio & Core Focus (Lebar) */}
                <motion.div 
                    className={`${styles.card} ${styles.bioCard}`} 
                    variants={cardVariants}
                    onMouseMove={handleMouseMove}
                >
                    <div className={styles.cardHeader}>
                        <span className={styles.icon}>💻</span>
                        <h3>Who I Am</h3>
                    </div>
                    <p>
                        I am a Software Engineer with a Bachelor in Informatics Multimedia and Technology from Universitas Ciputra and industry training as an iOS Developer Intern at the Apple Developer Academy. My work spans native mobile engineering (Swift, Jetpack Compose, Flutter), applied AI (Core ML, on-device LLMs, YOLO CNNs, Gemini API), and resilient Laravel/MySQL backends & offline-first Electron ERP systems.
                    </p>
                </motion.div>

                {/* Kartu 2: Personal Info (Kotak) */}
                <motion.div 
                    className={`${styles.card} ${styles.infoCard}`} 
                    variants={cardVariants}
                    onMouseMove={handleMouseMove}
                >
                    <div className={styles.cardHeader}>
                        <span className={styles.icon}>👤</span>
                        <h3>Profile</h3>
                    </div>
                    <ul className={styles.list}>
                        <li><strong>Role:</strong> Software Engineer</li>
                        <li><strong>Focus:</strong> Mobile (iOS, Swift), AI & Backend (Laravel)</li>
                        <li><strong>Based in:</strong> Surabaya, Indonesia (Origin: Balikpapan)</li>
                        <li><strong>Status:</strong> Open to Full-Time Engineering Roles</li>
                    </ul>
                </motion.div>

                {/* Kartu 3: Education & Training (Lebar) */}
                <motion.div 
                    className={`${styles.card} ${styles.eduCard}`} 
                    variants={cardVariants}
                    onMouseMove={handleMouseMove}
                >
                    <div className={styles.cardHeader}>
                        <span className={styles.icon}>🎓</span>
                        <h3>Education & Academy</h3>
                    </div>
                    <div className={styles.timeline}>
                        <div className={styles.timelineItem}>
                            <h4>Universitas Ciputra Surabaya</h4>
                            <p>Bachelor in Informatics Multimedia and Technology (Aug 2022 – Jun 2026) • CGPA: 3.45 / 4.00</p>
                        </div>
                        <div className={styles.timelineItem}>
                            <h4>Apple Developer Academy</h4>
                            <p>iOS Developer Intern (Mar 2026 – Present) • 5 Swift Apps & On-Device AI</p>
                        </div>
                    </div>
                </motion.div>

                {/* Kartu 4: Organization & Certifications (Kotak) */}
                <motion.div 
                    className={`${styles.card} ${styles.orgCard}`} 
                    variants={cardVariants}
                    onMouseMove={handleMouseMove}
                >
                    <div className={styles.cardHeader}>
                        <span className={styles.icon}>🏆</span>
                        <h3>Key Highlights</h3>
                    </div>
                    <ul className={styles.list}>
                        <li>
                            <strong>HACKFEST 2024 Finalist</strong>
                            <span>Gamified Laravel & MySQL Web App (10-Day Sprint)</span>
                        </li>
                        <li>
                            <strong>BNSP Certified Programmer</strong>
                            <span>Official National Competency (Dec 2025)</span>
                        </li>
                        <li>
                            <strong>cPanel Pro & CEFR B2 English</strong>
                            <span>Server Admin (May 2026) & DPT B2 (Mar 2026)</span>
                        </li>
                    </ul>
                </motion.div>
            </motion.div>
        </section>
    );
};