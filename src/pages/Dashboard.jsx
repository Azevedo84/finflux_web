import { useEffect, useState } from "react"

function Dashboard({ setPagina }) {

  const usuario = localStorage.getItem("nome_usuario")
  const id_usuario = localStorage.getItem("id_usuario")

  const [contas, setContas] = useState([])
  const [entradas, setEntradas] = useState(0)
  const [saidas, setSaidas] = useState(0)
  const [resultado, setResultado] = useState(0)
  const [faturas, setFaturas] = useState([])

  const [menuMov, setMenuMov] = useState(false)
  const [menuCartao, setMenuCartao] = useState(false)
  const [menuCad, setMenuCad] = useState(false)

  const total = contas.reduce((soma, c) => {
    return soma + Number(c.SALDO)
  }, 0).toFixed(2)

  const totalFaturas = faturas.reduce((soma, f) => {
    return soma + Number(f.valor)
  }, 0).toFixed(2)

  useEffect(() => {
    buscarContas()
    buscarResumo()
    buscarFaturas()
  }, [])

  function sair() {
    localStorage.removeItem("nome_usuario")
    localStorage.removeItem("id_usuario")
    window.location.reload()
  }

  async function buscarContas() {

    const resposta = await fetch(`/api/contas-correntes/${id_usuario}`)
    const dados = await resposta.json()

    setContas(dados)

  }

  async function buscarResumo() {

    const resposta = await fetch(`/api/resumo-mes/${id_usuario}`)

    const dados = await resposta.json()

    console.log("RESUMO:", dados)

    setEntradas(dados.entradas)
    setSaidas(dados.saidas)
    setResultado(dados.resultado)
  }

  async function buscarFaturas() {

    const resposta = await fetch(`/api/faturas-abertas/${id_usuario}`)
    const dados = await resposta.json()

    setFaturas(dados)

  }

  return (
    <div>

      <h1>Dashboard</h1>

      <p>Bem vindo {usuario}</p>

      <h2>Resumo do mês</h2>

      <p>Entradas: {entradas}</p>
      <p>Saídas: {saidas}</p>
      <p>Resultado: {resultado}</p>

      <h2>Contas</h2>

      {contas.map((c, index) => (
        <p key={index}>
          {c.DESCRICAO} — {c.SALDO}
        </p>
      ))}

      <h3>Total Contas: {total}</h3>

      <h2>Cartões de Crédito</h2>

      {faturas.map((f, index) => (
        <p key={index}>
          {f.banco} — vence {f.vencimento} — {f.valor}
        </p>
      ))}

      <h3>Total Faturas: {totalFaturas}</h3>

    </div>
   )

}

  export default Dashboard