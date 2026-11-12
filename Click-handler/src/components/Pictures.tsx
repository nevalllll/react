import styles from './Pictures.module.css'
import Card from '../Card'

type Props = {}

export default function Pictures({ }: Props) {
    return (
        <div>
            <div className={styles.cardcontainer}>
                <Card title="susi" text="super susi" image="https://picsum.photos/200/300" />
                <Card title="Paul" text="super Paul" image="https://picsum.photos/200/300" />
                <Card title="Peter" text="super Peter" image="https://picsum.photos/200/300" />
            </div>

        </div>
    )
}