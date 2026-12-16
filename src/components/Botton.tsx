import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    texto?: string;
    variante?: 'primario' | 'perigo';

}

export function Button({ texto, variante = 'primario', style, ...rest }:ButtonProps) {
    const corDeFundo = variante === 'primario' ? '#007bff' : '#dc3545';

    return (
        <button
         {...rest}
         style={{
            backgroundColor: corDeFundo,
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            padding: '8px 16px',
            cursor: 'pointer',
            ...style,
         }}
         >
            {texto}
         </button>
    );
}