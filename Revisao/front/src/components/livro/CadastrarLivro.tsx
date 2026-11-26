import { useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";

function CadastrarLivro() {
    const [nome, setNome] = useState("");
    const [autor, setAutor] = useState("");

    function submeterLivro(e: any) {
        e.preventDefault();
        enviarLivroAPI();

    }

    async function enviarLivroAPI() {
        const livro: Livro = {
            nome,
            autor
        }

        try {
            const resposta = await axios.post("http://localhost:5152/api/livro/cadastrar", livro);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <form onSubmit={submeterLivro}>
                <h1>Cadastrar Livros </h1>
                <div>
                    <label>Nome</label>
                    <input type="text" onChange={(e) => setNome(e.target.value)} required />
                </div>
                <div>
                    <label>Autor</label>
                    <input type="text" onChange={(e) => setAutor(e.target.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarLivro;