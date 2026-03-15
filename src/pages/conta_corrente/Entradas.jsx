import { useEffect, useMemo, useState } from "react"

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

  const [categorias, setCategorias] = useState([])
  const [estabelecimentos, setEstabelecimentos] = useState([])

  const [mensagem, setMensagem] = useState("")
  const [erro, setErro] = useState("")
  const [salvando, setSalvando] = useState(false)

  const idUsuario = localStorage.getItem("id_usuario")

  const saldoProjetado = useMemo(() => {
    const valorNumerico = Number(valor || 0)

    if (Number.isNaN(valorNumerico)) {
      return Number(saldoAtual || 0)
    }

    return Number(saldoAtual || 0) + valorNumerico
  }, [saldoAtual, valor])

  useEffect(() => {
    buscarBancos()
    buscarCategorias()
    buscarEstabelecimentos()
  }, [])

  useEffect(() => {
    if (banco) {
      buscarTiposConta(banco)
    }
  }, [banco])

  useEffect(() => {
    if (tipoConta) {
      buscarSaldo()
    }
  }, [tipoConta])

  async function requestJson(url, options) {
    const resposta = await fetch(url, options)

    if (!resposta.ok) {
      throw new Error(`Erro na requisição: ${url}`)
    }

    return resposta.json()
  }

  async function requestComFallback(endpoints, options) {
    for (let index = 0; index < endpoints.length; index += 1) {
      const endpoint = endpoints[index]

      try {
        const dados = await requestJson(endpoint, options)
        return dados
      } catch {
        if (index === endpoints.length - 1) {
          throw new Error(`Nenhum endpoint disponível: ${endpoints.join(", ")}`)
        }
      }
    }

    return []
  }

  function limparFeedback() {
    setMensagem("")
    setErro("")
  }

  function limparFormulario() {
    setValor("")
    setEstabelecimento("")
    setCategoria("")
    setObservacao("")
  }

  async function buscarBancos() {
    try {
      const dados = await requestJson(`/api/contas-entrada/${idUsuario}`)
      setBancos(Array.isArray(dados) ? dados : [])
    } catch {
      setErro("Não foi possível carregar os bancos.")
    }
  }

  async function buscarTiposConta(idBanco) {
    limparFeedback()

    try {
      const dados = await requestJson(`/api/tipos-conta/${idUsuario}/${idBanco}`)

      const tipos = Array.isArray(dados) ? dados : []
      setTiposConta(tipos)

      if (tipos.length === 1) {
        setTipoConta(tipos[0].ID)
        return
      }

      setTipoConta("")
      setSaldoAtual(0)
    } catch {
      setTiposConta([])
      setSaldoAtual(0)
      setErro("Não foi possível carregar os tipos de conta.")
    }
  }

  async function buscarSaldo() {
    try {
      const dados = await requestJson(`/api/saldo-conta/${idUsuario}/${banco}/${tipoConta}`)
      setSaldoAtual(Number(dados.SALDO || 0))
    } catch {
      setSaldoAtual(0)
      setErro("Não foi possível carregar o saldo da conta.")
    }
  }

  async function buscarCategorias() {
    const endpoints = [
      `/api/categorias-entrada/${idUsuario}`,
      `/api/categorias/${idUsuario}?tipo=entrada`,
      `/api/categorias/${idUsuario}`
    ]

    try {
      const dados = await requestComFallback(endpoints)
      setCategorias(Array.isArray(dados) ? dados : [])
    } catch {
      setCategorias([])
    }
  }

  async function buscarEstabelecimentos() {
    const endpoints = [
      `/api/estabelecimentos-entrada/${idUsuario}`,
      `/api/estabelecimentos/${idUsuario}?tipo=entrada`,
      `/api/estabelecimentos/${idUsuario}`
    ]

    try {
      const dados = await requestComFallback(endpoints)
      setEstabelecimentos(Array.isArray(dados) ? dados : [])
    } catch {
      setEstabelecimentos([])
    }
  }

  async function salvarLancamento() {
    limparFeedback()

    if (!data || !banco || !tipoConta || !valor || !categoria) {
      setErro("Preencha os campos obrigatórios: data, banco, tipo de conta, valor e categoria.")
      return
    }

    if (Number(valor) <= 0) {
      setErro("Informe um valor maior que zero.")
      return
    }

    const payload = {
      id_usuario: Number(idUsuario),
      data,
      id_banco: Number(banco),
      id_tipo_conta: Number(tipoConta),
      valor: Number(valor),
      id_estabelecimento: estabelecimento ? Number(estabelecimento) : null,
      id_categoria: Number(categoria),
      observacao
    }

    const endpoints = [
      "/api/lancamentos-entrada",
      "/api/entradas",
      "/api/conta-corrente/entradas"
    ]

    setSalvando(true)

    try {
      await requestComFallback(endpoints, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })

      setMensagem("Lançamento salvo com sucesso.")
      limparFormulario()
      await buscarSaldo()
    } catch {
      setErro("Não foi possível salvar o lançamento.")
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div>
      <h1>Entradas</h1>

      <h3>Lançamento</h3>

      <div>
        <p>Data *</p>
        <input
          type="date"
          value={data}
          onChange={(event) => setData(event.target.value)}
        />

        <p>Banco *</p>
        <select
          value={banco}
          onChange={(event) => setBanco(Number(event.target.value) || "")}
        >
          <option value="">Selecione</option>

          {bancos.map((itemBanco) => (
            <option key={itemBanco.ID} value={itemBanco.ID}>
              {itemBanco.DESCRICAO}
            </option>
          ))}
        </select>

        <p>Tipo de conta *</p>
        <select
          value={tipoConta}
          onChange={(event) => setTipoConta(Number(event.target.value) || "")}
          disabled={!banco}
        >
          <option value="">Selecione</option>

          {tiposConta.map((itemTipoConta) => (
            <option key={itemTipoConta.ID} value={itemTipoConta.ID}>
              {itemTipoConta.DESCRICAO}
            </option>
          ))}
        </select>

        <p>Saldo atual</p>
        <p>{Number(saldoAtual).toFixed(2)}</p>

        <p>Valor *</p>
        <input
          type="number"
          step="0.01"
          min="0"
          value={valor}
          onChange={(event) => setValor(event.target.value)}
        />

        <p>Estabelecimento</p>
        <select
          value={estabelecimento}
          onChange={(event) => setEstabelecimento(event.target.value)}
        >
          <option value="">Selecione</option>

          {estabelecimentos.map((itemEstabelecimento) => (
            <option key={itemEstabelecimento.ID} value={itemEstabelecimento.ID}>
              {itemEstabelecimento.DESCRICAO}
            </option>
          ))}
        </select>

        <p>Categoria *</p>
        <select
          value={categoria}
          onChange={(event) => setCategoria(event.target.value)}
        >
          <option value="">Selecione</option>

          {categorias.map((itemCategoria) => (
            <option key={itemCategoria.ID} value={itemCategoria.ID}>
              {itemCategoria.DESCRICAO}
            </option>
          ))}
        </select>

        <p>Observação</p>
        <input
          type="text"
          value={observacao}
          onChange={(event) => setObservacao(event.target.value)}
        />

        <br />
        <br />

        <p>Saldo projetado</p>
        <p>{saldoProjetado.toFixed(2)}</p>

        {mensagem && <p>{mensagem}</p>}
        {erro && <p>{erro}</p>}

        <button onClick={salvarLancamento} disabled={salvando}>
          {salvando ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </div>
  )
}

export default Entradas
