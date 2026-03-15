import { useState } from "react"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Entradas from "./pages/conta_corrente/Entradas"
import Saidas from "./pages/conta_corrente/Saidas"
import Transferencias from "./pages/conta_corrente/Transferencias"
import Layout from "./layout/Layout"

function App() {

  const id_usuario = localStorage.getItem("id_usuario")

  const [pagina, setPagina] = useState("dashboard")

  if (!id_usuario) {
    return <Login />
  }

  if (pagina === "dashboard") {
    return (
      <Layout setPagina={setPagina} pagina={pagina}>
        <Dashboard />
      </Layout>
    )
  }

  if (pagina === "entradas") {
    return (
      <Layout setPagina={setPagina} pagina={pagina}>
        <Entradas />
      </Layout>
    )
  }

  if (pagina === "saidas") {
    return (
      <Layout setPagina={setPagina} pagina={pagina}>
        <Saidas />
      </Layout>
    )
  }

  if (pagina === "transferencias") {
    return (
      <Layout setPagina={setPagina} pagina={pagina}>
        <Transferencias />
      </Layout>
    )
  }

}

export default App