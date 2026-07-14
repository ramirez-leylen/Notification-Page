import Notification from "./Notification"

export default function NotificationSection(props) {
    const notifications = props.notifications.map((notif) => {
        return (
            <Notification 
                key={notif.id}
                data={notif}
            />
        )
    })
    
    return (
        <section className="notificationSection">
            <div className="notificationSection__header">
                <h2 className="notificationSection__title">{props.title}</h2>
                <hr className="notificationSection__line" />
            </div>
            <div className="notificationSection__notifications">
                {notifications}
            </div>
        </section>
    )
}