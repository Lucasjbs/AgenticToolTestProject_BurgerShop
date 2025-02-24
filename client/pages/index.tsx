import Head from "next/head";
import Image from "next/image";

function MyButton() {
    return (
        <button>
            I'm a button
        </button>
    );
}

function MyNavbar() {
    return (
        <nav style={styles.navbar}>
            {/* Logo and Name */}
            <div style={styles.logoContainer}>
                <Image src="/burger_logo.png" alt="Logo" width={40} height={40} />
                <span style={styles.companyName}>The Burger Shop</span>
            </div>

            {/* Navigation Links */}
            <div style={styles.navLinks}>
                <a href="#" style={styles.link}>Home</a>
                <a href="#" style={styles.link}>Menu</a>
                <a href="#" style={styles.link}>About</a>
                <a href="#" style={styles.icon}>🍔</a>
            </div>
        </nav>
    );
}

function MyFooter() {
    return (
        <footer>
            I'm a button
        </footer>
    );
}

export default function MyApp() {
    return (
        <div>
            <Head>
                <title>Homepage</title>
            </Head>
            <MyNavbar />
            <MyButton />
        </div>
    );
}

const styles = {
    navbar: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#EE7011",
        color: "white",
    },
    logoContainer: {
        display: "flex",
        alignItems: "center",
    },
    companyName: {
        marginLeft: "10px",
        fontSize: "1.2rem",
        fontWeight: "bold",
    },
    navLinks: {
        display: "flex",
        gap: "15px",
    },
    link: {
        color: "white",
        textDecoration: "none",
        fontSize: "1rem",
    },
    icon: {
        fontSize: "1.5rem",
    },
};
