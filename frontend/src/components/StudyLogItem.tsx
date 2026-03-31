import type { StudyLog } from '../types/studyLog'

function StudyLogItem(props : StudyLog) {
    return (
        <tr>
            <td>{props.title}</td>
            <td>{props.studyDate}</td>
            <td>{props.content}</td>
            <td>{props.studyMinutes}分</td>
            <td>{props.tags.join(", ")}</td>
        </tr>
    );
}

export default StudyLogItem;