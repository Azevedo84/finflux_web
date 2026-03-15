import { useState } from "react"

function Login() {

    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    async function fazerLogin(e) {

    e.preventDefault()

    const resposta = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            senha: senha
        })
    })

    const dados = await resposta.json()

    console.log(dados)

    if (!resposta.ok) {
        alert(dados.detail)
        return
    }

    localStorage.setItem("nome_usuario", dados.usuario)
    localStorage.setItem("id_usuario", dados.id)

    window.location.reload()

}

    return (
        <div>

            <h2>Login Finflux</h2>

            <div>
                <input
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />
            </div>

            <button type="button" onClick={fazerLogin}>
                Entrar
            </button>

        </div>
    )
}

export default Login