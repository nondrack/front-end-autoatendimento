import { Link } from 'react-router-dom'
import { useState } from "react";

interface Usuario {
    nome: string;
    ativo: boolean;
}

export function Perfil () {
    const [usuario, SetUsuario] = useState<Usuario>({
        nome: "Lucas",
        ativo: true,
    });
    function alternarStatus() {
        SetUsuario((prev) => ({
            ...prev,
            ativo: !prev.ativo,
            nome: prev.nome === "Carlos" ? "Lucas" : prev.nome === "Lucas" ? "Bia" : "Carlos",
        }))
    }
    return (
        <div>
            <p>{usuario.nome} - {usuario.ativo ? "Ativo" : "Inativo"}</p>
            <button onClick={alternarStatus}>Alterar status</button>
        </div>
    )
}

