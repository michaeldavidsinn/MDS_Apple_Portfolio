import { motion } from "framer-motion";
import PropTypes from "prop-types";
import skills from "../../data/skills.json";
import history from "../../data/history.json";
import { getImageurl } from "../../utils";
import styles from "./Experience.module.css";

const SKILL_GROUPS = [
    {
        id: "mobile",
        icon: "📱",
        title: "Mobile Development",
        subtitle: "Native iOS, Apple frameworks & cross-platform UI",
    },
    {
        id: "ai",
        icon: "🧠",
        title: "Applied AI & Machine Learning",
        subtitle: "On-device inference, computer vision & LLM APIs",
    },
    {
        id: "web",
        icon: "💻",
        title: "Web & Desktop Engineering",
        subtitle: "RESTful web backends, standalone ERP & reactive frontends",
    },
    {
        id: "tools",
        icon: "🗄️",
        title: "Backend, Database & Server",
        subtitle: "Relational schema architecture, Linux hosting & Git workflows",
    },
];

export const Experience = () => {
    const itemVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
    };

    const handleMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    };

    return (
        <section className={styles.container} id="experience">
            <div className={styles.sectionHeader}>
                <h2 className={styles.title}>Experience & Skills</h2>
                <p className={styles.sectionSubtitle}>
                    Professional engineering journey and core technical stack across mobile, applied AI, and scalable backend systems.
                </p>
            </div>

            {/* 1. ATAS: Full-Width Asymmetric Timeline (0% Ruang Kosong) */}
            <div className={styles.timelineSection}>
                <div className={styles.blockHeader}>
                    <span className={styles.blockEyebrow}>Work Experience</span>
                </div>

                <ul className={styles.timelineList}>
                    {history.map((historyItem, id) => {
                        const isPresent = historyItem.endDate.toLowerCase() === "present";
                        const dateLabel =
                            historyItem.startDate === historyItem.endDate
                                ? historyItem.startDate
                                : `${historyItem.startDate} – ${historyItem.endDate}`;

                        return (
                            <motion.li
                                key={id}
                                className={styles.timelineRow}
                                variants={itemVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: "some" }}
                            >
                                {/* Kolom Kiri (Desktop): Tanggal & Status */}
                                <div className={styles.dateColumn}>
                                    <span className={styles.dateText}>{dateLabel}</span>
                                    {isPresent && (
                                        <span className={styles.currentBadge}>
                                            <span className={styles.currentDot} />
                                            Current
                                        </span>
                                    )}
                                </div>

                                {/* Kolom Tengah: Garis Vertikal & Titik Timeline */}
                                <div className={styles.railColumn} aria-hidden="true">
                                    <div
                                        className={`${styles.timelineDot} ${
                                            isPresent ? styles.timelineDotActive : ""
                                        }`}
                                    />
                                </div>

                                {/* Kolom Kanan: Kartu Pengalaman Lebar & Proporsional */}
                                <div
                                    className={styles.historyCard}
                                    onMouseMove={handleMouseMove}
                                >
                                    <div className={styles.historyHeader}>
                                        <img
                                            src={getImageurl(historyItem.imageSrc)}
                                            alt={`${historyItem.organisation} Logo`}
                                            className={styles.companyLogo}
                                        />
                                        <div className={styles.historyItemDetails}>
                                            <div className={styles.titleRow}>
                                                <h3>{historyItem.role}</h3>
                                                {/* Tampil hanya pada layar tablet/mobile saat kolom tanggal kiri disembunyikan */}
                                                <div className={styles.mobileMeta}>
                                                    {isPresent && (
                                                        <span className={styles.currentBadge}>
                                                            <span className={styles.currentDot} />
                                                            Current
                                                        </span>
                                                    )}
                                                    <span className={styles.mobileDate}>{dateLabel}</span>
                                                </div>
                                            </div>
                                            <h4>{historyItem.organisation}</h4>
                                        </div>
                                    </div>

                                    <ul className={styles.achievements}>
                                        {historyItem.experiences.map((experience, idx) => (
                                            <li key={idx}>{experience}</li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>

            {/* 2. BAWAH: Bento Grid Skills 2x2 (Responsif Penuh) */}
            <div className={styles.skillsSection}>
                <div className={styles.blockHeader}>
                    <span className={styles.blockEyebrow}>Technical Stack</span>
                </div>

                <div className={styles.skillsBentoGrid}>
                    {SKILL_GROUPS.map((group) => {
                        const groupSkills = skills.filter((s) => s.category === group.id);
                        return (
                            <motion.div
                                key={group.id}
                                className={styles.skillBentoCard}
                                variants={itemVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: "some" }}
                                onMouseMove={handleMouseMove}
                            >
                                <div className={styles.bentoHeader}>
                                    <span className={styles.bentoIcon}>{group.icon}</span>
                                    <div>
                                        <h3 className={styles.bentoTitle}>{group.title}</h3>
                                        <p className={styles.bentoSubtitle}>{group.subtitle}</p>
                                    </div>
                                </div>

                                <div className={styles.skillPillsGrid}>
                                    {groupSkills.map((skill, idx) => (
                                        <div key={idx} className={styles.skillPill}>
                                            <div className={styles.skillIconBox}>
                                                <img
                                                    src={getImageurl(skill.imageSrc)}
                                                    alt={skill.title}
                                                />
                                            </div>
                                            <span>{skill.title}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

Experience.propTypes = {
    skills: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            imageSrc: PropTypes.string.isRequired,
            category: PropTypes.string.isRequired,
        })
    ),
    history: PropTypes.arrayOf(
        PropTypes.shape({
            role: PropTypes.string.isRequired,
            organisation: PropTypes.string.isRequired,
            startDate: PropTypes.string.isRequired,
            endDate: PropTypes.string.isRequired,
            imageSrc: PropTypes.string.isRequired,
            experiences: PropTypes.arrayOf(PropTypes.string).isRequired,
        })
    ),
};
