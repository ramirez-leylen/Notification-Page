export default function Notification(props) {
    let timestamp = ""
    const now = new Date(Date.now())
    const diffNowTimestamp = now - props.data.createdAt

    const hora = 1000*60*60

    if (diffNowTimestamp < (hora)) {                                    // hace menos de una hora
        timestamp = Math.floor(diffNowTimestamp/1000/60) + "min ago"
    }
    else if (diffNowTimestamp < (hora*24)) {                            // hace menos de un dia
        timestamp = Math.floor(diffNowTimestamp/1000/60/60) + "h ago"
    }
    else {
        timestamp = props.data.createdAt.toLocaleDateString()
    }

    return (
        <article className="notification">
            <img 
                className="notification__img"  
                src={props.data.icon} 
                alt={props.data.title} 
            />
            <div className="notification__content">
                <div className="notification__header">
                    <h3 className="notification__title">{props.data.title}</h3>
                    <p className="notification__timestamp">{timestamp}</p>
                </div>
                <p className="notification__body">{props.data.body}</p>
            </div>
            
            {props.data.amount > 1 && <div className="notification__amount">{props.data.amount}</div>}
        </article>
    )
}