import axios from "axios";
import { useEffect, useState } from "react";
import { Livro } from "../../models/Livro";
import { Link } from "react-router-dom";

function ListarLivros() {

    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        listarLivrosAPI();
    }, [])

    async function listarLivrosAPI() {
        try {
            const resposta = await axios.get<Livro[]>("http://localhost:5152/api/livro/listar");
            setLivros(resposta.data);
        } catch (error) {
            console.log(error);
        }
    }

    async function deletarLivroAPI(id: number) {
        try {
            const resposta = await axios.delete(`http://localhost:5152/api/livro/deletar/${id}/`);
            listarLivrosAPI();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>Listar Livros</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Criado Em</th>
                        <th>Deletar</th>
                        <th>Alterar</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro) => (
                        <tr key={livro.id}>
                            <td>{livro.id}</td>
                            <td>{livro.nome}</td>
                            <td>{livro.autor}</td>
                            <td>{livro.criadoEm}</td>
                            <td>
                                <button onClick={() => deletarLivroAPI(livro.id!)}>
                                    Deletar
                                </button>
                            </td>
                            <td>
                                <Link to={`/livro/alterar/${livro.id}`}>Alterar</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    );
}

export default ListarLivros;