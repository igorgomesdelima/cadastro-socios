import { useEffect, useState } from "react";

const API = "http://localhost:5094/api/socios";

export default function App() {
  const [socios, setSocios] = useState([]);
  const [nome, setNome] = useState("");
  const [debito, setDebito] = useState("");

  // uma funcao para buscar a lista
  async function carregar(url) {
    const r = await fetch(url);
    setSocios(await r.json());
  }

  useEffect(() => {
    carregar(API);
  }, []);

  async function cadastrar(e) {
    e.preventDefault(); // impede que ao enviar um formulario recarregue a pagina toda

    await fetch(API, {
      method: "POST", // diz que e um cadastro
      headers: {"Content-Type": "application/json"}, // header avisa que o corpo e JSON
      body: JSON.stringify({ nome, debito: Number(debito) }), // transforma o objeto em texto JSON
    });

    setNome("");
    setDebito("");
    carregar(API);
  }

  /*function mostrarDevedores() {
    fetch("http://localhost:5094/api/socios/devedores")
      .then(r => r.json())
      .then(dados => setSocios(dados));
  }*/

  return (
    <div>
      <h1>Socios</h1>

      <form onSubmit={cadastrar}>
        <input
          placeholder="Nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
        />
        <input
          placeholder = "Debito"
          value = {debito}
          onChange = {e => setDebito(e.target.value)}
        />
        <button type="Submit">Cadastrar Socio</button>
      </form>

      <button onClick={() => carregar(API)}>Todos</button>
      <button onClick={() => carregar(API + "/devedores")}>So os devedores</button>

      <ul>
        {socios.map(s => (
          <li key={s.id}>{s.nome} - R$ {s.debito}</li>
        ))}
      </ul>
    </div>
  );
}