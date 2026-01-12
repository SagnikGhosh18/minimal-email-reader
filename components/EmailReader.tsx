import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { EmailReaderProps } from "@/lib/types/email-reader-props";

const EmailReader = ({email} : EmailReaderProps) => {
    if(!email) {
        return <div></div>;
    }
    const {
        subject = "",
        from,
        tag,
        message,
        address,
        time,
    } = email;
    const emailDate = new Date(time);

    return (
        <div className="flex flex-col w-full p-2 gap-4">
            <div className="text-lg">
            <h3>Subject: {subject}</h3>
            </div>
            <div className="flex flex-row justify-between text-sm">
                <span>From: {from} {`<${address}>`}</span>
                <p>{`${emailDate.getDate()}/${emailDate.getMonth()}/${emailDate.getFullYear()}`}</p>
            </div>
            <div className="border-black border-2 rounded-full p-1.5 text-sm">
                <p>{tag}</p>
            </div>
            <div>
                {message}
            </div>
        </div>
    )
}

export default EmailReader;