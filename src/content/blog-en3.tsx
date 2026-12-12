import Link from "next/link";
import { localizedPath } from "@/lib/site";
import type { BlogPost } from "./blog";

const L = (path: string, children: React.ReactNode) => (
  <Link href={localizedPath(path, "en")}>{children}</Link>
);

/** Late-December posts. Same rules as blog-en.tsx: one situation per post, checked against the viewer's code. */
export const blogEn3: readonly BlogPost[] = [
  {
    slug: "what-is-att00001-htm",
    date: "2026-12-14",
    title: "What is ATT00001.htm, and why did it come with my email?",
    description:
      "An email arrived with ATT00001.htm, ATT00001.txt or ATT00001.dat attached, and nobody attached it. What each one is, whether to open it, and how the sender can stop it.",
    body: (
      <>
        <p>
          A colleague sends you a document. Under it, next to the file they meant to send, there is
          a second attachment called <code>ATT00001.htm</code>. They say they did not attach it.
          They are right: a mail program made it on the way.
        </p>
        <p>
          There are three common versions of this file. They look alike, but each one has a
          different cause.
        </p>

        <h2>ATT00001.htm or ATT00001.txt: the rest of the message</h2>
        <p>
          An email is built from parts. A simple message has one part, the text. A message with a
          file has at least two: the text, then the file.
        </p>
        <p>
          Some mail apps let you put the file in the middle of the text. Apple Mail on a Mac,
          iPhone or iPad does this often, because it inserts the file where the cursor is. The
          message then has three parts: text, file, more text.
        </p>
        <p>
          Outlook and Exchange show the first text part as the body. Text that comes after the
          file has nowhere to go, so it becomes an attachment with a made-up name.{" "}
          <code>ATT00001.htm</code> is that text as HTML, and <code>ATT00001.txt</code> is the
          plain-text version. Open it and you usually find the last paragraph of the message, or
          the sender&apos;s signature.
        </p>
        <p>
          The second common cause is a mail server that adds a footer. Company disclaimers,
          &quot;this email came from outside the organization&quot; warnings and mailing-list
          footers are sometimes added as a separate part at the end. The receiving app then shows
          the footer as <code>ATT00001.txt</code>. When there are two such parts, the second one
          is <code>ATT00002</code>, and so on.
        </p>

        <h2>ATT00001.dat: a different problem</h2>
        <p>
          A <code>.dat</code> file with this name is usually Outlook&apos;s own packaging format,
          the same thing as <code>winmail.dat</code>. The real attachments are inside it, and the
          file needs a tool that can unpack it. {L("/open-winmail-dat", "How to open winmail.dat")}{" "}
          covers this case.
        </p>

        <h2>Is it safe to open?</h2>
        <p>
          The file comes from the message itself, so it is as safe as the message it came with.
          If you trust the email, the <code>.htm</code> file is just the rest of what the sender
          wrote, and it opens in your browser.
        </p>
        <p>
          If you did not expect the email, check the message before you open any attachment. An
          unknown sender can name a harmful file <code>ATT00001.htm</code> as easily as anything
          else. {L("/blog/check-who-really-sent-an-email", "How to check who really sent an email")}{" "}
          shows what to look at.
        </p>

        <h2>If you only have the email as a file</h2>
        <p>
          Sometimes the message reaches you as a saved <code>.msg</code> or <code>.eml</code>{" "}
          file, and you have no Outlook. Open it in the {L("/", "MsgLens viewer")}: the{" "}
          <code>ATT00001</code> files are listed with the other attachments, and you can download
          them from there. The file is read in your browser and is not uploaded.
        </p>

        <h2>How the sender can stop it</h2>
        <ul>
          <li>
            <strong>Apple Mail on a Mac:</strong> in the Edit menu, open Attachments and turn on
            &quot;Always Insert Attachments at End of Message&quot;.
          </li>
          <li>
            <strong>iPhone or iPad:</strong> write the whole message first, then add the
            attachment at the very end.
          </li>
          <li>
            <strong>A footer from the company server:</strong> only IT can change how the footer
            is added. Tell them which message showed it.
          </li>
        </ul>
      </>
    ),
  },
  {
    slug: "open-outlook-meeting-invite-without-outlook",
    date: "2026-12-17",
    title: "Opening an Outlook meeting invite saved as .msg, without Outlook",
    description:
      "A colleague sent a meeting invitation as a .msg file. How to read the time, place and attendees without Outlook, and how to get the meeting into your own calendar.",
    body: (
      <>
        <p>
          A colleague drags a meeting invitation out of Outlook and sends you the file. It ends in{" "}
          <code>.msg</code>, like any saved email. You open it in a free viewer, and you see a
          subject and some text, but not the one thing you need: when the meeting is.
        </p>

        <h2>A .msg file is not always an email</h2>
        <p>
          <code>.msg</code> is Outlook&apos;s file format for any single item, not only for mail.
          Meeting requests, calendar appointments, contacts and tasks all save as{" "}
          <code>.msg</code>, and the file name gives no hint which one you have.{" "}
          {L("/what-is-a-msg-file", "What a .msg file is")} explains the format.
        </p>
        <p>
          The start time, the end time and the location of a meeting are stored in fields that an
          email never uses. A viewer that treats every file as an email does not read those
          fields, so it shows the subject and the description and drops the rest.
        </p>

        <h2>What you see in MsgLens</h2>
        <p>
          Drop the file into the {L("/", "MsgLens viewer")}. It reads the item type first, and for
          a meeting or an appointment it shows:
        </p>
        <ul>
          <li>a <strong>Meeting</strong> or <strong>Appointment</strong> label;</li>
          <li>
            <strong>When</strong>: the date, the start time and the end time;
          </li>
          <li>
            <strong>Where</strong>: the room or the address, as the organizer typed it;
          </li>
          <li>
            <strong>Attendees</strong>: the people who were invited;
          </li>
          <li>
            a <strong>Repeats</strong> label when the meeting is part of a series.
          </li>
        </ul>
        <p>
          The description, with the agenda or the online meeting link, is shown below, like the
          body of an email.
        </p>

        <h2>Which time zone is that?</h2>
        <p>
          Outlook stores the start and end time in UTC. The viewer shows them in the time zone of
          the device you open the file on. If the organizer is in London and you are in
          Singapore, you see the Singapore time. That is usually what you want, because it is
          the time you must join.
        </p>
        <p>
          If the description says &quot;3 pm UK time&quot; and the time on screen is different,
          the two are probably the same moment. Check your device&apos;s time zone before you
          decide one of them is wrong.
        </p>

        <h2>For a repeating meeting</h2>
        <p>
          The viewer tells you that the meeting repeats, but not the full pattern, such as
          &quot;every second Tuesday until June&quot;. The organizer often writes the pattern in
          the description. If not, ask them.
        </p>

        <h2>Getting the meeting into your calendar</h2>
        <p>
          Google Calendar and Apple Calendar cannot import a <code>.msg</code> file. These work
          instead:
        </p>
        <ol>
          <li>
            Ask the organizer to add your email address to the invitation. It then arrives as a
            normal invite that your calendar can accept.
          </li>
          <li>
            Ask for an <code>.ics</code> file. That is the standard calendar format, and every
            calendar app opens it.
          </li>
          <li>
            Or create the event yourself, with the time and place from the viewer.
          </li>
        </ol>
        <p>
          If someone already sent you an <code>.ics</code> file, you do not need a viewer.
          Double-click it, and your calendar adds it. MsgLens tells you this if you drop an{" "}
          <code>.ics</code> file into it. Outlook for Mac saves appointments in this format, not
          as <code>.msg</code>.
        </p>

        <h2>Contacts work the same way</h2>
        <p>
          A contact card saved from Outlook is also a <code>.msg</code>. MsgLens shows the name,
          the phone numbers and the email address instead of an empty message.
        </p>
      </>
    ),
  },
  {
    slug: "email-tracking-images",
    date: "2026-12-21",
    title: "Does opening an email tell the sender? Tracking images, explained",
    description:
      "Many emails carry a tiny remote image that reports when you open them. How it works, what Outlook, Gmail and Apple Mail do about it, and what happens when you open a saved .msg or .eml.",
    body: (
      <>
        <p>
          Newsletters, shops and sales teams often know when you opened their email. They do not
          need a read receipt for this. They use an image.
        </p>

        <h2>How a tracking image works</h2>
        <p>
          The email contains an image that is not stored in the message. It stays on the
          sender&apos;s server, and the email only has its address. Each recipient gets a
          slightly different address, for example with a code for your email address at the end.
        </p>
        <p>
          When your mail app shows the message, it downloads the image. The server then records
          that your code was requested, and when. It can also see the network address you came
          from, which gives a rough location, and the kind of app you used. The image is often
          one transparent pixel, so you never see it.
        </p>
        <p>
          It cannot tell whether you read the message, or for how long. It only knows that
          something loaded the image.
        </p>

        <h2>What mail apps do about it</h2>
        <ul>
          <li>
            <strong>Outlook for Windows (classic)</strong> does not download pictures from the
            internet automatically for most messages. You click a bar at the top of the message to
            load them.
          </li>
          <li>
            <strong>Gmail</strong> loads images through Google&apos;s own servers. The sender
            still sees that the message was opened, but not your network address.
          </li>
          <li>
            <strong>Apple Mail</strong> has Mail Privacy Protection. When it is on, Apple loads
            remote content in the background, whether you open the message or not, so the sender
            cannot tell a real open from an automatic one.
          </li>
        </ul>

        <h2>Saved email files still carry them</h2>
        <p>
          When you save a message as a <code>.msg</code> or <code>.eml</code> file, the image
          addresses are saved with it. Open that file years later in a viewer that loads remote
          images, and the sender&apos;s server gets a request. It may also see the network you
          are on now, such as your new employer&apos;s.
        </p>
        <p>
          Usually that does not matter. It matters more for the files people save on purpose:
          complaints, disputes, messages from someone you no longer want to hear from, or{" "}
          {L("/blog/saving-an-email-as-evidence", "emails kept as evidence")}.
        </p>

        <h2>What MsgLens does</h2>
        <p>
          The {L("/", "MsgLens viewer")} blocks remote images by default. When a message has
          them, a bar says how many images would be loaded from an external server. Nothing is
          requested until you click <strong>Load images</strong>.
        </p>
        <p>
          Images that are stored inside the file, such as a company logo in a signature, are
          shown at once. They are part of the message, and showing them sends nothing anywhere.
        </p>
        <p>
          Your choice applies to that one message only. The next file you open starts blocked
          again. When you {L("/convert-msg-to-pdf", "save your .msg files as one PDF")}, remote images
          stay blocked too.
        </p>

        <h2>When to load the images</h2>
        <p>
          Load them when the message is from someone you know and the images carry content you
          need, such as a chart or a product photo. Leave them off for unknown senders, for
          suspicious messages, and for anything you keep as a record. The text of the message is
          complete without them.
        </p>
      </>
    ),
  },
  {
    slug: "email-time-sent-received-time-zones",
    date: "2026-12-24",
    title: "Why the time on a saved email does not match: sent, received and time zones",
    description:
      "The same email shows 17:24 for you and 09:24 for a colleague abroad. Where an email's time comes from, how to read it in the headers, and how to quote it correctly.",
    body: (
      <>
        <p>
          You tell a colleague the email arrived at 17:24. They open the same file and see 09:24.
          Neither of you is wrong. The file stores one moment, and each of your computers shows
          it in its own time zone.
        </p>

        <h2>Where the time in an email comes from</h2>
        <p>An email can carry several times. These are the ones that matter:</p>
        <ul>
          <li>
            <strong>Date</strong>: written by the sender&apos;s computer when the message was
            sent. It is only as correct as the sender&apos;s clock.
          </li>
          <li>
            <strong>Received</strong>: each mail server that passed the message on adds a line
            with its own time. These come from servers, so they are usually more reliable.
          </li>
          <li>
            In a <code>.msg</code> file, Outlook also keeps its own sent and received times,
            stored in UTC.
          </li>
        </ul>

        <h2>Why viewers show different clock times</h2>
        <p>
          A viewer converts the stored time to the time zone of the device it runs on. MsgLens
          does the same. Our sample message was sent at 09:24 UTC. A computer in Taiwan shows
          17:24, and a computer in London in March shows 09:24.
        </p>
        <p>
          So before you compare times with someone, compare time zones. A difference of exact
          hours is almost always this.
        </p>

        <h2>Read the time in the headers</h2>
        <p>
          The raw headers show each time with its offset from UTC. In the{" "}
          {L("/", "MsgLens viewer")}, open the message and click <strong>View raw headers</strong>.
          A line like this:
        </p>
        <pre>
          <code>Date: Thu, 12 Mar 2026 17:24:00 +0800</code>
        </pre>
        <p>
          means 17:24 at UTC plus 8 hours, which is 09:24 UTC. The <code>Received</code> lines
          below it use the same form. Read them from the bottom up to follow the message from
          the sender to you.
        </p>
        <p>
          A message saved from your own Sent Items usually has no raw headers. It never travelled
          through the internet to reach your mailbox, so no server added any. Outlook&apos;s
          stored times are still in the file. The sent time is kept when you{" "}
          {L("/msg-to-eml", "convert the .msg to .eml")}.
        </p>

        <h2>When the times really do not agree</h2>
        <ul>
          <li>
            <strong>Date is far from the first Received line:</strong> the sender&apos;s clock
            was wrong, or the message waited in an outbox, for example on a laptop that was
            offline.
          </li>
          <li>
            <strong>A big gap between two Received lines:</strong> a server held the message,
            often a spam filter or a busy relay.
          </li>
          <li>
            <strong>Date is in the future or decades in the past:</strong> treat the message with
            care. Spam often has odd dates.
          </li>
        </ul>

        <h2>Quote the time with its zone</h2>
        <p>
          When the time matters, for a deadline, a complaint or{" "}
          {L("/blog/saving-an-email-as-evidence", "evidence")}, write it with the zone: &quot;12
          March 2026, 17:24 (UTC+8)&quot;. Anyone, in any country, can then check it against the
          file.
        </p>
      </>
    ),
  },
  {
    slug: "garbled-characters-old-email",
    date: "2026-12-28",
    title: "Garbled characters in an old email file: why it happens and what to try",
    description:
      "An old .msg or .eml shows cafÃ© instead of café, or lines of symbols instead of Chinese or Russian. What causes it, which cases can be fixed, and which cannot.",
    body: (
      <>
        <p>
          You open an old email and the text is wrong. &quot;Café&quot; reads{" "}
          <code>cafÃ©</code>, or a message in Chinese, Japanese or Russian is a line of strange
          symbols. The file is usually fine. It was read with the wrong character set.
        </p>

        <h2>What a character set is</h2>
        <p>
          A file stores text as numbers. A character set says which number means which letter.
          There are many of them. Modern email mostly uses UTF-8, but older messages often use a
          regional set: Windows-1252 for Western Europe, Windows-1251 for Russian, Big5 for
          Traditional Chinese, Shift_JIS for Japanese, and others.
        </p>
        <p>
          If a program reads the numbers with a different set from the one they were written in,
          you get garbage. The letter é in UTF-8 is two numbers. Read as Windows-1252, those two
          numbers become two letters: <code>Ã©</code>.
        </p>

        <h2>Where the character set is stored</h2>
        <ul>
          <li>
            In an <code>.eml</code> file, each part declares it, for example{" "}
            <code>Content-Type: text/html; charset=&quot;big5&quot;</code>. A subject line in
            another language is encoded, like <code>=?big5?B?...?=</code>.
          </li>
          <li>
            In a <code>.msg</code> file, the HTML body is stored as raw bytes, and a separate
            field gives the code page they were written in. A viewer that ignores this field and
            reads every body as UTF-8 breaks many non-English messages.
          </li>
        </ul>

        <h2>What MsgLens does</h2>
        <p>
          The {L("/", "MsgLens viewer")} reads the code page from the <code>.msg</code> file and
          decodes the body with it. It knows the common Windows code pages, including the ones
          for Central European, Cyrillic, Greek, Turkish, Hebrew, Arabic, Baltic and Vietnamese
          text, and Big5, GBK, Shift_JIS and EUC-KR for Chinese, Japanese and Korean. When a file
          declares no code page and the UTF-8 reading fails, it tries Windows-1252 instead of
          showing you a page of replacement marks.
        </p>
        <p>
          Many messages store their formatted body as compressed RTF, not as HTML. That text
          carries its own code page, and the viewer reads it from there.{" "}
          {L("/outlook-msg-no-html-body", "Why most Outlook messages have no HTML body")}{" "}
          explains this format.
        </p>

        <h2>When the text cannot be repaired</h2>
        <ul>
          <li>
            <strong>Question marks instead of letters</strong> (<code>????</code>): the letters
            were replaced when the message was written or saved. The original characters are not
            in the file, so no viewer can bring them back.
          </li>
          <li>
            <strong>Only the subject is broken:</strong> the sending program encoded the subject
            badly. The body may still be correct.
          </li>
          <li>
            <strong>The file declares the wrong set:</strong> some old programs wrote one set and
            labeled it as another. A viewer follows the label, so the result is wrong in every
            viewer.
          </li>
        </ul>

        <h2>What to try</h2>
        <ol>
          <li>Open the file in a second viewer. If both break it the same way, the problem is in the file.</li>
          <li>If the body is fine and only the subject is broken, read the subject from the first lines of the body or the quoted reply.</li>
          <li>
            If MsgLens shows garbage and another program shows the text correctly, tell us with
            the feedback link under the message. A description of the language and the program
            that made the file is enough. Do not send the file.
          </li>
        </ol>
      </>
    ),
  },
  {
    slug: "keep-emails-when-leaving-a-job",
    date: "2026-12-31",
    title: "Leaving a job: which emails you can keep, and how to save them",
    description:
      "Before your work mailbox closes, sort what is yours from what belongs to the company. What is usually fine to keep, what is not, and which file format to save it in.",
    body: (
      <>
        <p>
          On your last day, your work mailbox usually closes within hours. People often notice
          what they needed from it only a week later. A little sorting before you go saves that
          problem, and keeps you out of a much bigger one.
        </p>
        <p>
          This is general guidance, not legal advice. Your contract and your company&apos;s
          policy decide what applies to you.
        </p>

        <h2>The mailbox is not yours</h2>
        <p>
          A work mailbox belongs to the employer. Most companies also have rules about sending
          company information to personal accounts, and data-protection law covers the personal
          data of clients and colleagues in those messages. Forwarding a folder of client mail to
          your private Gmail can break your contract and that law, even with good intentions.
        </p>

        <h2>Usually fine to keep</h2>
        <p>These are about you, and you have a clear reason to keep them:</p>
        <ul>
          <li>your offer letter, contract and any changes to it;</li>
          <li>payslips, bonus letters and pension or benefits information;</li>
          <li>approvals of leave, overtime or expenses that were not yet paid;</li>
          <li>performance reviews and written feedback about your work;</li>
          <li>the resignation or termination messages themselves.</li>
        </ul>
        <p>
          The cleanest way is to ask HR for copies. Then nobody can later say you took something
          without permission.
        </p>

        <h2>Not yours to take</h2>
        <ul>
          <li>client lists, prices, contracts and proposals;</li>
          <li>internal plans, reports and source files;</li>
          <li>anything with other people&apos;s personal data;</li>
          <li>&quot;examples of my work&quot; that contain any of the above.</li>
        </ul>
        <p>
          If you want examples for a portfolio, ask your manager which ones you may keep, and get
          the answer in writing.
        </p>

        <h2>Which format to save in</h2>
        <ul>
          <li>
            <strong>PDF</strong> is easy to read on any device and easy to send to a lawyer or an
            authority. It loses the technical details of the message. You can{" "}
            {L("/convert-msg-to-pdf", "convert a .msg to PDF")} without Outlook.
          </li>
          <li>
            <strong>.msg or .eml</strong> keeps the original message with its headers and
            attachments. This matters when a date or a sender may be questioned later. See{" "}
            {L("/msg-vs-eml", "EML vs MSG")} for the difference between the two.
          </li>
        </ul>
        <p>
          For messages that may matter in a dispute, keep both. The reasons are in{" "}
          {L("/blog/saving-an-email-as-evidence", "Saving an email as evidence")}.
        </p>

        <h2>Reading the files later</h2>
        <p>
          A year from now you may not have Outlook. The {L("/", "MsgLens viewer")} opens{" "}
          <code>.msg</code> and <code>.eml</code> files in a browser, reads them on your own
          device, and can save any of them as a PDF. A folder of files can be dropped in at once.
        </p>

        <h2>Do it before the last week</h2>
        <p>
          Access is often reduced as soon as your notice is accepted. Make your list early, ask
          HR early, and leave the last days for the handover itself.
        </p>
      </>
    ),
  },
];
