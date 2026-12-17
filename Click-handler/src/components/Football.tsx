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
    const [search, setSearch] = React.useState('')
    const [sort, setSort] = React.useState('high')

    React.useEffect(() => {
        fetch('https://api.openligadb.de/getgoalgetters/wm26/2026')
            .then(response => response.json())
            .then(data => setPlayers(data))
    }, [])

    // Spieler filtern
    const filteredPlayers = players.filter(player =>
        player.goalGetterName.toLowerCase().includes(search.toLowerCase())
    )

    // Spieler sortieren
    if (sort === 'high') {
        filteredPlayers.sort((a, b) => b.goalCount - a.goalCount)
    } else {
        filteredPlayers.sort((a, b) => a.goalCount - b.goalCount)
    }

    // Alle Tore zählen
    let totalGoals = 0

    players.forEach(player => {
        totalGoals = totalGoals + player.goalCount
    })

    return (
        <div className={styles.football}>
            <h1>Goal Getters</h1>
            <p>FIFA World Cup 2026</p>

            <h2>Total Goals: {totalGoals}</h2>

            <div className={styles.controls}>

                <input
                    className={styles.search}
                    type="text"
                    placeholder="Search for a player..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <div className={styles.sortButtons}>
                    <button
                        className={sort === 'high' ? styles.active : ''}
                        onClick={() => setSort('high')}
                    >
                        Most goals ↓
                    </button>

                    <button
                        className={sort === 'low' ? styles.active : ''}
                        onClick={() => setSort('low')}
                    >
                        Least goals ↑
                    </button>
                </div>

            </div>

            <p className={styles.found}>
                Players found: {filteredPlayers.length}
            </p>

            <div className={styles.players}>
                {filteredPlayers.map((player) => (
                    <Player
                        key={player.goalGetterId}
                        name={player.goalGetterName}
                        goals={player.goalCount}
                        ranking={players
                            .sort((a, b) => b.goalCount - a.goalCount)
                            .findIndex(p => p.goalGetterId === player.goalGetterId) + 1}
                    />
                ))}
            </div>
        </div>
    )
}