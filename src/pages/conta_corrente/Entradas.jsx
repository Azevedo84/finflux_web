import { useState, useEffect } from "react"

function Entradas() {

  const hoje = new Date().toISOString().split("T")[0]

  const [data, setData] = useState(hoje)
  const [banco, setBanco] = useState("")
  const [valor, setValor] = useState("")
  const [estabelecimento, setEstabelecimento] = useState("")
  const [categoria, setCategoria] = useState("")
  const [observacao, setObservacao] = useState("")
  const [bancos, setBancos] = useState([])
  const [tiposConta, setTiposConta] = useState([])
  const [tipoConta, setTipoConta] = useState("")
  const [saldoAtual, setSaldoAtual] = useState(0)

  useEffect(() => {
    buscarBancos()
  }, [])

  useEffect(() => {
    if (tipoConta) {
      buscarSaldo()
    }
  }, [tipoConta])

  async function buscarBancos() {

    const id_usuario = localStorage.getItem("id_usuario")

    const resposta = await fetch(`/api/contas-entrada/${id_usuario}`)

    const dados = await resposta.json()

    setBancos(dados)

  }

  async function buscarTiposConta(idBanco) {

    const id_usuario = localStorage.getItem("id_usuario")

    const resposta = await fetch(`/api/tipos-conta/${id_usuario}/${idBanco}`)

    const dados = await resposta.json()

    setTiposConta(dados)

    if (dados.length === 1) {
      setTipoConta(dados[0].ID)
    }

  }

  async function buscarSaldo() {

    const id_usuario = localStorage.getItem("id_usuario")

    const resposta = await fetch(`/api/saldo-conta/${id_usuario}/${banco}/${tipoConta}`)

    const dados = await resposta.json()

    setSaldoAtual(dados.SALDO)

  }

  return (

    <div>

      <h1>Entradas</h1>

      <h3>Lançamento</h3>

      <div>

        <p>Data</p>
        <input
          type="date"
          value={data}
          onChange={(e) => setData(e.target.value)}
        />

        <p>Banco</p>
        <select
          value={banco}
          onChange={(e) => {
            const id = Number(e.target.value)
            setBanco(id)
            setTipoConta("")
            buscarTiposConta(id)
          }}
        >

          <option value="">Selecione</option>

          {bancos.map((b) => (
            <option key={b.ID} value={b.ID}>
              {b.DESCRICAO}
            </option>
          ))}
        </select>

        <p>Tipo de conta</p>
        <select
          value={tipoConta}
          onChange={(e) => setTipoConta(e.target.value)}
        >

          <option value="">Selecione</option>

          {tiposConta.map((t) => (
            <option key={t.ID} value={t.ID}>
              {t.DESCRICAO}
            </option>
          ))}

        </select>

        <p>Saldo atual</p>
        <p>{Number(saldoAtual).toFixed(2)}</p>

        <p>Valor</p>
        <input
          type="number"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <p>Estabelecimento</p>
        <select
          value={estabelecimento}
          onChange={(e) => setEstabelecimento(e.target.value)}
        >
          <option value="">Selecione</option>
        </select>

        <p>Categoria</p>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >
          <option value="">Selecione</option>
        </select>

        <p>Observação</p>
        <input
          type="text"
          value={observacao}
          onChange={(e) => setObservacao(e.target.value)}
        />

        <br /><br />

        <p>Saldo projetado</p>
        <p>0,00</p>

        <button>Salvar</button>

      </div>

    </div>

  )
}

export default Entradas