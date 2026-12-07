
function Lista({ itens }) {
  return (
    <div>
      <h2>O que estou aprendendo</h2>

      <ul>
        {itens.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;
