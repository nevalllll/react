import styles from './Football.module.css'

type Props = {}

export default function Football({ }: Props) {
    return (
        <div className={styles.football}>
            Goal getters
            <p>FIFA World Cup 2026</p>
        </div>
    )
}