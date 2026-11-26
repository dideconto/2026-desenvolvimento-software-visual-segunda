import { useEffect, useState } from "react";
import { Livro } from "../../models/Livro";
import axios from "axios";
import { useParams } from "react-router-dom";

function AlterarLivro() {
    const [nome, setNome] = useState("");
    const [autor, setAutor] = useState("");
    const { id } = useParams();

    useEffect(() => {
        buscarLivroIdAPI(Number(id));
    }, [])

    async function buscarLivroIdAPI(id: number) {
        try {
            const resposta = await axios.get<Livro>(`http://localhost:5152/api/livro/buscar/${id}`);
            setNome(resposta.data.nome);
            setAutor(resposta.data.autor);
        } catch (error) {
            console.log(error);
        }
    }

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
            const resposta = await axios.put(`http://localhost:5152/api/livro/alterar/${id}`, livro);
            console.log(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <form onSubmit={submeterLivro}>
                <h1>Alterar Livros </h1>
                <div>
                    <label>Nome</label>
                    <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
                </div>
                <div>
                    <label>Autor</label>
                    <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required />
                </div>
                <button type="submit">Salvar</button>
            </form>
        </div>
    );
}

export default AlterarLivro;