import React from 'react'
import styles from './Player.module.css'

type Props = {
    name: string;
    goals: number;
    ranking: number;
}

export default function Player({ name, goals, ranking }: Props) {
    return (
        <div className={styles.player}>
            <h3>{name}</h3>
            <p>Goals: {goals}</p>
            <p>Ranking: {ranking}</p>
        </div>
    )
}