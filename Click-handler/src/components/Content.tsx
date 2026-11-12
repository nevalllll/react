import styles from './Content.module.css'
import Pictures from './Pictures'

type Props = {}

export default function Content({ }: Props) {
    return (
        <div className={styles.container}>
            <div>Menu</div>
            <Pictures />
        </div>
    )
}