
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
    const [minimumGoals, setMinimumGoals] = React.useState(0)
    const [sort, setSort] = React.useState('high')

    React.useEffect(() => {
        fetch('https://api.openligadb.de/getgoalgetters/wm26/2026')
            .then(response => response.json())
            .then(data => setPlayers(data))
    }, [])

    // Spieler filtern
    const filteredPlayers = players.filter(player =>
        player.goalGetterName.toLowerCase().includes(search.toLowerCase()) &&
        player.goalCount >= minimumGoals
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

            <input
                type="text"
                placeholder="Search player..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <h3>Filter by goals</h3>

            <button onClick={() => setMinimumGoals(0)}>All</button>
            <button onClick={() => setMinimumGoals(1)}>1+ Goals</button>
            <button onClick={() => setMinimumGoals(2)}>2+ Goals</button>
            <button onClick={() => setMinimumGoals(3)}>3+ Goals</button>

            <h3>Sort players</h3>

            <button onClick={() => setSort('high')}>
                Most goals
            </button>

            <button onClick={() => setSort('low')}>
                Least goals
            </button>

            <p>Players found: {filteredPlayers.length}</p>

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
