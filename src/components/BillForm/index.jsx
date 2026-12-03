import { useState } from "react"

import styles from "./bill-form.module.css"

export default function BillForm() {
    const [total, setTotal] = useState("")
    const [people, setPeople] = useState(2)
    const [percent, setPercent] = useState(10)

  return (
    <section className={styles.card}>
        <div className={styles.cardInput}>
        <label htmlFor="total" className={styles.label}>Valor da conta</label>
        <input id="total" type="number" className={styles.input} value={total} onChange={(e) => setTotal(e.target.value)} />
        </div>

        <div className={styles.cardInput}>
        <label htmlFor="people" className={styles.label}>Pessoas</label>
        <input id="people" type="number" className={styles.input} value={people} onChange={(e) => setPeople(e.target.value)} />
        </div>

        <p className={styles.label}>Gorjeta</p>
        <div className={styles.tips}>
            <button className={percent == 0 ? styles.active : styles.tip} onClick={() => setPercent(0)}>0%</button>

            <button className={percent == 10 ? styles.active : styles.tip} onClick={() => setPercent(10)}>10%</button>

            <button className={percent == 15 ? styles.active : styles.tip} onClick={() => setPercent(15)}>15%</button>
        </div>

        <div className={styles.result}>
            <p>Total com gotjeta</p>
            <p>Cada pessoa paga</p>
        </div>
    </section>
  )
}
