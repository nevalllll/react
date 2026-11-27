import React from 'react'

type Props = {
    title: string;
    priority?: string;
}

export default function TaskItem({ title, priority = "Normal" }: Props) {
    const [isDone, setIsDone] = React.useState<boolean>(false)
    return (
        <div>
            <p>title: {title}</p>
            <p>Priority: {priority}</p>
            <button onClick={() => setIsDone(!isDone)}>
                {isDone ? "Undo" : "Complete"}
            </button>
        </div>
    )
}