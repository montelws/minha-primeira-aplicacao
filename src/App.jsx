
import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Lista from "./components/Lista";

function App() {
  const tecnologias = [
    "HTML",
    "CSS",
    "JavaScript",
    "React"
  ];

  return (
    <>
      <Header />

      <main>
        <h2>Minha jornada na programação</h2>

        <Card
          titulo="Primeiro projeto React"
          descricao="Aprendendo a criar componentes e reutilizar códigos usando props."
        />

        <Card
          titulo="Aprendendo JSX"
          descricao="Utilizando JavaScript junto com uma estrutura semelhante ao HTML."
        />

        <Lista itens={tecnologias} />
      </main>

      <Footer />
    </>
  );
}

export default App;
