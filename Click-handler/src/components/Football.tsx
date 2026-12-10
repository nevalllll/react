import React from 'react'
import styles from './Football.module.css'
import Player from './Player'

type GoalGetter = {
    goalGetterId: number;
    goalGetterName: string;
    goalCount: number;
}
type Props = {}

export default function Football({ }: Props) {

    const [players, setPlayers] = React.useState<GoalGetter[]>([])
    React.useEffect(() => {
        fetch('https://api.openligadb.de/getgoalgetters/wm26/2026')
            .then(response => response.json())
            .then(data => setPlayers(data))
    }, [])

    const filteredPlayers = players.filter(player => player.goalCount > 0)

    return (
        <div className={styles.football}>
            <h1>Goal Getters</h1>
            <p> FIFA World Cup 2026</p>
            <div className={styles.players}>
                {filteredPlayers.map((player, index) => (
                    <Player
                        key={player.goalGetterId}
                        name={player.goalGetterName}
                        goals={player.goalCount}
                        ranking={index + 1}
                    />
                ))}
            </div>
        </div>
    )
}