import { EmailCardProps } from "@/lib/types/email-card-prop";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const EmailCard = ({ email, onSelect }: EmailCardProps) => {

    const emailDate = new Date(email.time);

    function onCardClick(id:string) {
        onSelect(id);
    }

    return (
        <Card className={`${email.read==='false' ? "bg-white" : "bg-gray-200"}`} onClick={() => onCardClick(email.id)}>
            <CardHeader>
                <CardTitle>{email.subject}</CardTitle>
            </CardHeader>
            <CardContent>
                {email.from}
            </CardContent>
            <CardFooter>
                {`${emailDate.getDate()}/${emailDate.getMonth()}/${emailDate.getFullYear()}`}
            </CardFooter>
        </Card>
    )
}

export default EmailCard;