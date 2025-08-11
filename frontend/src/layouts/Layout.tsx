import styles from './Layout.module.css'
import Header from '../components/Header.tsx'

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <main>
                {children}
            </main>
        </>
        )
}