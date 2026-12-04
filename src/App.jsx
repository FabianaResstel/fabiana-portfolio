// Temporary test page — will be replaced later.
const styles = {
  main: {
    maxWidth: '40rem',
    margin: '0 auto',
    padding: '3rem 1.25rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.25rem',
  },
  heading: {
    fontSize: 'clamp(2rem, 7vw, 3rem)',
  },
  pill: {
    background: 'var(--color-accent)',
    color: 'var(--color-text)',
    fontWeight: 500,
    fontSize: '0.875rem',
    padding: '0.35rem 0.9rem',
    borderRadius: '999px',
  },
  button: {
    background: 'var(--color-primary)',
    color: '#FFFFFF',
    fontWeight: 500,
    border: 'none',
    borderRadius: '999px',
    padding: '0.85rem 1.5rem',
    cursor: 'pointer',
  },
}

function App() {
  return (
    <main style={styles.main}>
      <h1 style={styles.heading}>Websites &amp; apps for small businesses and makers</h1>
      <span style={styles.pill}>$0/month to keep your site online</span>
      <p>
        I design and build friendly, fast websites and simple apps that help
        small businesses and makers share their work and reach more people.
      </p>
      <button type="button" style={styles.button}>
        Let&apos;s build something together
      </button>
    </main>
  )
}

export default App
