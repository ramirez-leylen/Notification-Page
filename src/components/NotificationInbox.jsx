import NotificationSection from "./NotificationSection"
import notifications from "../notifications"

export default function NotificationInbox() {
    const today = new Date(Date.now())
    const yesterday = new Date(Date.now() - (1000*60*60*24))
    
    const todayNotifs = notifications.filter(notif => 
        notif.createdAt.toDateString() == today.toDateString()
    ).sort((a, b) => b.createdAt - a.createdAt);

    const yestardayNotifs = notifications.filter(notif => 
        notif.createdAt.toDateString() == yesterday.toDateString()
    ).sort((a, b) => b.createdAt - a.createdAt);

    const earlierNotifs = notifications.filter(notif => 
        (notif.createdAt.toDateString() != today.toDateString())
        && (notif.createdAt.toDateString() != yesterday.toDateString())
    ).sort((a, b) => b.createdAt - a.createdAt);
    
    return (
        <main className="notificationInbox">
            <NotificationSection 
                title="Today"
                notifications={todayNotifs}
            />
            <NotificationSection 
                title="Yesterday"
                notifications={yestardayNotifs}
            />
            <NotificationSection 
                title="Earlier"
                notifications={earlierNotifs}
            />
        </main>
    )
}