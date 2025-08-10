import styles from '../styles/Home.module.css'


export default function Home() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <img
          src="/images/profile.jpg"
          alt="Photo de profil"
          className={styles.profileImage}
        />
        <h1 className={styles.title}>Bienvenue sur mon Portfolio</h1>
        <p className={styles.subtitle}>
          Développeur Web | Next.js | JavaScript
        </p>
      </header>

      <section className={styles.section}>
        <h2>À propos de moi</h2>
        <p>
          Passionné par le développement web, j’aime créer des sites modernes,
          rapides et optimisés.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Mes Projets</h2>
        <div className={styles.projects}>
          <div className={styles.card}>
            <h3>Projet 1</h3>
            <p>Une application moderne construite avec Next.js</p>
          </div>
          <div className={styles.card}>
            <h3>Projet 2</h3>
            <p>Un site e-commerce optimisé pour les performances</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Contact : monemail@example.com</p>
      </footer>
    </div>
  );
}

