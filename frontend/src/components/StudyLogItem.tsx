import type { StudyLog } from '../types/studyLog'
import { Link } from 'react-router-dom';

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
            <td>
                <button onClick={() => props.onDelete(props.id)}>Delete</button>
                <Link to={`/edit/${props.id}`}>Edit</Link>
            </td>
        </tr>
    );
}

export default StudyLogItem;