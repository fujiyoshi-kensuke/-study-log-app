import type { StudyLog } from '../types/studyLog'
import { Link } from 'react-router-dom';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

type StudyLogItemProps = StudyLog & {
    onDelete: (id: number) => void;
}

function StudyLogItem(props : StudyLogItemProps) {
    return (
        <tr>
            <td>
                <div className="study-title">{props.title}</div>
                <div className="study-content-preview">{props.content}</div>
            </td>
            <td>{props.studyDate}</td>
            <td>{props.studyMinutes}min</td>
            <td className="col-tags">
                <div className="table-tag-list">
                    {props.tags.map((tag, index) => (
                    <span key={index} className="tag-pill">
                        {tag}
                    </span>
                    ))}
                </div>
            </td>
            <td>
                <div className="action-buttons">
                    <Link to={`/edit/${props.id}`} className="edit-link">
                        <EditIcon fontSize="small" />
                        Edit
                    </Link>

                    <button className="delete-button" onClick={() => props.onDelete(props.id)}>
                        <DeleteIcon fontSize="small" />
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default StudyLogItem;