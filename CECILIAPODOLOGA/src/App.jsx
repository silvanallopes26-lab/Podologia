import React from "react";

// COMPONENTES
function Header() {
  return (
    <header className="header">
      <h1>CECILIA PODOLOGA</h1>
    </header>
  );
}

function Main() {
  return (
    <main className="main">
      <section className="card">
        <h2>Bem-vindo</h2>
        <p>
          Essa é a estrutura inicial do seu App.jsx em React.
        </p>

        <button>Clique aqui</button>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 - Meu Projeto</p>
    </footer>
  );
}

// APP PRINCIPAL
export default function App() {

  return (
    <div className="container">
      <Header />
      <Main />
      <Footer />

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: Arial, sans-serif;
        }

        body {
          background: #05443c7b;
          color: white;
        }

        .container {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .header {
          background: #34a318df;
          padding: 20px;
          text-align: center;
          border-bottom: 2px solid #11bc2ed0;
        }

        .main {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .card {
          background: #36be75d2;
          padding: 30px;
          border-radius: 16px;
          text-align: center;
          width: 350px;
          box-shadow: 0 0 20px rgba(34, 178, 53, 0.55);
        }

        .card h2 {
          margin-bottom: 10px;
          color: #e5f838;
        }

        .card p {
          margin-bottom: 20px;
          color: #e0da6e;
        }

        button {
          background: #38bdf8;
          color: black;
          border: none;
          padding: 12px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
          transition: 0.3s;
        }

        button:hover {
          transform: scale(1.05);
          background: #43a228;
        }

        .footer {
          background: #40b970da;
          text-align: center;
          padding: 15px;
          border-top: 2px solid #2e9866d2;
        }
      `}</style>
    </div>
  );
}
