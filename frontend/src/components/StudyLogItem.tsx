type StudyLogItemProps = {
    title: string;
    studyDate: string;
    content: string;
    studyMinutes: number;
    tags: string[];
}

function StudyLogItem(props : StudyLogItemProps) {
    return (
        <li>
            <h3>{props.title}</h3>
            <p>学習日付: {props.studyDate}</p>
            <p>{props.content}</p>
            <p>学習時間: {props.studyMinutes}分</p>
            <p>タグ: {props.tags.join(", ")}</p>
        </li>
    );
}

export default StudyLogItem;