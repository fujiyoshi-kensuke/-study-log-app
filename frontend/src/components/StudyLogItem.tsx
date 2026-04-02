import type { StudyLog } from '../types/studyLog'

type StudyLogItemProps = StudyLog & {
    onDelete: (id: number) => void;
}

function StudyLogItem(props : StudyLogItemProps) {
    return (
        <tr>
            <td>{props.title}</td>
            <td>{props.studyDate}</td>
            <td>{props.content}</td>
            <td>{props.studyMinutes}分</td>
            <td>{props.tags.join(", ")}</td>
            <td><button onClick={() => props.onDelete(props.id)}>Delete</button></td>
        </tr>
    );
}

export default StudyLogItem;