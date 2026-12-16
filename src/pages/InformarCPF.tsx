import { useState, ChangeEvent } from "react";
import { Link } from "react-router-dom";
import styles from "./styles/InformarCPF.module.css";

export function InformarCPF() {
  const [cpf, setCpf] = useState<string>("");

  // Formata automaticamente para 000.000.000-00
  function formatarCPF(valor: string): string {
    const apenasNumeros = valor.replace(/\D/g, "").slice(0, 11);
    return apenasNumeros
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setCpf(formatarCPF(e.target.value));
  }

  function adicionarNumero(num: string) {
    const atual = cpf.replace(/\D/g, "");
    if (atual.length < 11) {
      setCpf(formatarCPF(atual + num));
    }
  }

  function apagarUltimo() {
    const atual = cpf.replace(/\D/g, "").slice(0, -1);
    setCpf(formatarCPF(atual));
  }

  const numeros: string[] = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

  return (
    <main className={styles.container}>
      <div className={styles.formulario}>
        <h2>Informe seu CPF</h2>

        <input
          type="text"
          inputMode="numeric"
          placeholder="000.000.000-00"
          value={cpf}
          onChange={handleChange}
          className={styles.inputCpf}
        />

        <div className={styles.teclado}>
          {numeros.map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => adicionarNumero(num)}
              className={styles.tecla}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCpf("")}
            className={styles.teclaAcao}
          >
            Limpar
          </button>
          <button
            type="button"
            onClick={() => adicionarNumero("0")}
            className={styles.tecla}
          >
            0
          </button>
          <button
            type="button"
            onClick={apagarUltimo}
            className={styles.teclaAcao}
          >
            ⌫
          </button>
        </div>

        <Link to="/EfetuarCompra" className={styles.link}>
          Comprar
        </Link>
      </div>
    </main>
  );
}
