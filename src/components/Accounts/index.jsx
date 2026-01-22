import { IconBank, IconWallet } from "../Icon";
import styles from "./accounts.module.css";

const formater = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const Accounts = ({ item }) => {
  return (
    <>
      <div className={styles.accont}>
        <div className={styles.bank}>
          <IconBank />
          <p className={styles.label}>{item.bank}</p>
        </div>
        <div className={styles.details}>
          <p className={styles.label}>Saldo</p>
          <p>{formater.format(item.balance)}</p>
        </div>
      </div>
    </>
  );
};
