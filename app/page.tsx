'use client'
import { getEmails } from "@/api/service";
import EmailCard from "@/components/EmailCard";
import EmailReader from "@/components/EmailReader";
import { Card } from "@/components/ui/card";
import { Email } from "@/lib/types/email";
import { useEffect, useState } from "react";

export default function Home() {
  const [emails, setEmails] = useState<Email[] | []>([]);
  const [selectedEmail, setSelectedEmail] = useState<Email>(emails[0]);

  useEffect(() => {
    fetchEmails();
  }, []);

  async function fetchEmails() {
    try {
      const emails: Email[] = await getEmails();
      setEmails(emails);
    } catch (error) {
      console.log("Failed to fetch emails");
      setEmails([]);
    }
  }

  function onEmailSelect(id: string) {
    const selectedEmail = emails.find(email => email.id === id);
    console.log(selectedEmail);
    if(selectedEmail) {
      setSelectedEmail(selectedEmail);
      updateEmailStatuses(selectedEmail);
    }
  }

  function updateEmailStatuses(selectedEmail: Email) {
    const udpatedEmails = emails.map(email => {
      if(email?.id === selectedEmail?.id) {
        return {
          ...email,
          read: "true"
        };
      } else {
        return {
          ...email
        };
      }
    });
    setEmails(udpatedEmails);
  }

  console.log(emails);

  return (
    <div className="flex flex-row px-24 py-8 bg-zinc-50 gap-4">
      {/* LEFT PANEL */}
      <div className="flex-2 flex flex-col gap-4">
        {emails.map(email => {
          return <EmailCard key={email.id} email={email} onSelect={onEmailSelect}/>;
        })}
      </div>

      {/* EMAIL READER VIEW */}
      <div className="flex-8 flex flex-col items-start">
        <EmailReader email={selectedEmail}/>
      </div>
    </div>
  );
}
