import "./globals.css";

export const metadata = {
    title: "Countries Project",
    description: "Projeto de países",
    icons: {
        icon: "/icons/favicon.ico",
    },
};

export default function RootLayout({ children }) {
    return (
        <html>
            <body>{children}</body>
        </html>
    );
}
