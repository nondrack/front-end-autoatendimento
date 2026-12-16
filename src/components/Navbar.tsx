import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";


export function Navbar () {
    return(
       <nav className={styles.navbar}>
        <ul className={styles.lista}>
            <li className={styles.item}>
                <Link to="/" className={styles.link}>
                    Inicio
                </Link>
            </li>
            <li className={styles.item}>
                <Link to="/InformarCPF" className={styles.link}>
                    Informar CPF
                </Link>
            </li>
            <li className={styles.item}>
                <Link to="/EfetuarCompra" className={styles.link}>
                    Efetuar compra
                </Link>
            </li>
             <li className={styles.item}>
                <Link to="/FormaDePagamento" className={styles.link}>
                    Forma de pagamento
                </Link>
            </li>
             <li className={styles.item}>
                <Link to="/Pagamento" className={styles.link}>
                    Pagamento
                </Link>
            </li>
             <li className={styles.item}>
                <Link to="/Finalizar" className={styles.link}>
                    Finalização
                </Link>
            </li>
        </ul>
       </nav>
    );
}