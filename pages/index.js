import Link from 'next/link'

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Hotel Booking System</h1>
      <Link href="/hotels">
        <button style={styles.button}>View Hotels</button>
      </Link>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '50px auto',
    padding: '20px',
    textAlign: 'center'
  },
  title: {
    fontSize: '32px',
    marginBottom: '30px',
    color: '#333'
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#0070f3',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  }
}

