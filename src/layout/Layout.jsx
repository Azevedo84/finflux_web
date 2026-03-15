import Sidebar from "../components/Sidebar"

function Layout({ children, setPagina, pagina }) {

  return (
    <div style={{display: "flex"}}>

      <Sidebar setPagina={setPagina} pagina={pagina} />

      <div style={{marginLeft: "40px", flex: 1}}>
        {children}
      </div>

    </div>
  )

}

export default Layout