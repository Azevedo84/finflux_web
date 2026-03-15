import { useState } from "react"

function Sidebar({ setPagina, pagina }) {

  const [menuConta, setMenuConta] = useState(false)
  const [menuCartao, setMenuCartao] = useState(false)
  const [menuCad, setMenuCad] = useState(false)

  return (

    <div>

      <h3>Finflux</h3>

      <p
        onClick={() => setPagina("dashboard")}
        style={{ fontWeight: pagina === "dashboard" ? "bold" : "normal" }}
      >
        Dashboard
      </p>


      {/* CONTA CORRENTE */}

      <p onClick={() => setMenuConta(!menuConta)}>
        Conta Corrente
      </p>

      {menuConta && (
        <div style={{ marginLeft: "15px" }}>

          <p
            onClick={() => setPagina("entradas")}
            style={{ fontWeight: pagina === "entradas" ? "bold" : "normal" }}
          >
            Entradas
          </p>

          <p
            onClick={() => setPagina("saidas")}
            style={{ fontWeight: pagina === "saidas" ? "bold" : "normal" }}
          >
            Saídas
          </p>

          <p
            onClick={() => setPagina("transferencias")}
            style={{ fontWeight: pagina === "transferencias" ? "bold" : "normal" }}
          >
            Transferências
          </p>

        </div>
      )}


      {/* CARTÕES */}

      <p onClick={() => setMenuCartao(!menuCartao)}>
        Cartões
      </p>

      {menuCartao && (
        <div style={{ marginLeft: "15px" }}>

          <p
            onClick={() => setPagina("despesas_cartao")}
            style={{ fontWeight: pagina === "despesas_cartao" ? "bold" : "normal" }}
          >
            Despesas
          </p>

          <p
            onClick={() => setPagina("faturas")}
            style={{ fontWeight: pagina === "faturas" ? "bold" : "normal" }}
          >
            Faturas
          </p>

          <p
            onClick={() => setPagina("pagamentos_cartao")}
            style={{ fontWeight: pagina === "pagamentos_cartao" ? "bold" : "normal" }}
          >
            Pagamentos
          </p>

        </div>
      )}


      {/* CADASTROS */}

      <p onClick={() => setMenuCad(!menuCad)}>
        Cadastros
      </p>

      {menuCad && (
        <div style={{ marginLeft: "15px" }}>

          <p
            onClick={() => setPagina("bancos")}
            style={{ fontWeight: pagina === "bancos" ? "bold" : "normal" }}
          >
            Bancos
          </p>

          <p
            onClick={() => setPagina("categorias")}
            style={{ fontWeight: pagina === "categorias" ? "bold" : "normal" }}
          >
            Categorias
          </p>

          <p
            onClick={() => setPagina("usuarios")}
            style={{ fontWeight: pagina === "usuarios" ? "bold" : "normal" }}
          >
            Usuários
          </p>

        </div>
      )}


      <p
        onClick={() => setPagina("relatorios")}
        style={{ fontWeight: pagina === "relatorios" ? "bold" : "normal" }}
      >
        Relatórios
      </p>

    </div>

  )

}

export default Sidebar