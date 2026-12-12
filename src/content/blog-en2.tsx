import Link from "next/link";
import { localizedPath } from "@/lib/site";
import type { BlogPost } from "./blog";

const L = (path: string, children: React.ReactNode) => (
  <Link href={localizedPath(path, "en")}>{children}</Link>
);

/** December posts. Same rules as blog-en.tsx: one situation per post, written from first-hand checks. */
export const blogEn2: readonly BlogPost[] = [
  {
    slug: "read-msg-files-command-line",
    date: "2026-12-02",
    title: "Reading .msg files from the command line",
    description:
      "Print the headers and body of an Outlook .msg, save its attachments and convert it to .eml from a terminal, with real output from a sample file.",
    body: (
      <>
        <p>
          A browser viewer is right for one message. It is the wrong tool for a folder of 400
          exported messages, a server with no screen, or a script that must read the sender of
          every file in a support inbox. For those jobs you want a command.
        </p>
        <p>
          This post shows how to read <code>.msg</code> files from a terminal with{" "}
          <code>msglens-cli</code>, the command-line build of the parser behind this site. It
          also lists two other tools, and the one check you should run on any of them before you
          trust it with real mail.
        </p>

        <h2>Install, or run without installing</h2>
        <p>You need Node.js 20 or later. Then either of these works:</p>
        <pre>
          <code>{`# run once, nothing installed
npx msglens-cli read message.msg

# or install the "msglens" command
npm install -g msglens-cli`}</code>
        </pre>
        <p>
          The parser runs on your machine. It makes no network request, so it also works on a
          computer with no internet access once the package is installed.
        </p>

        <h2>Print a message</h2>
        <p>
          <code>read</code> prints the main headers, the attachment names and the body as plain
          text. This is the real output for our public sample file, shortened at the end:
        </p>
        <pre>
          <code>{`$ msglens read sample-message.msg
From: Dana Whitfield <dana.whitfield@northwind.example>
To: Sam Okafor <sam.okafor@example.com>
Date: Thu Mar 12 2026 17:24:00 GMT+0800 (Taiwan Standard Time)
Subject: Q3 supplier review - notes before Thursday
Attachments: msglens-logo.png, q3-supplier-rates.csv

------------------------------------------------------------

Hi Sam,
Thanks for pulling the Q3 numbers together. ...`}</code>
        </pre>
        <p>
          The date is shown in the time zone of the computer that runs the command. The file
          stores it in UTC, so the same message prints a different clock time on a server in
          another country. Use the JSON output when the exact value matters.
        </p>

        <h2>Get everything as JSON</h2>
        <p>
          Add <code>--json</code> for the full parsed message. One file gives one object;
          several files give an array. These are the fields you will use most:
        </p>
        <ul>
          <li>
            <code>subject</code>, <code>from</code>, <code>to</code>, <code>cc</code>: the
            addresses come as <code>{"{ name, address }"}</code> pairs.
          </li>
          <li>
            <code>date</code>: an ISO 8601 string in UTC, for example{" "}
            <code>2026-03-12T09:24:00.000Z</code>.
          </li>
          <li>
            <code>bodyText</code>: always filled, even when the message only had an HTML or RTF
            body.
          </li>
          <li>
            <code>body</code> and <code>bodyKind</code>: the HTML when there is HTML.
          </li>
          <li>
            <code>bodySource</code>: where the body came from (<code>html</code>,{" "}
            <code>rtf</code> or <code>text</code>).
          </li>
          <li>
            <code>attachments</code>: name, type and size for each one. The bytes are left out
            of the JSON.
          </li>
          <li>
            <code>headers</code>: the raw transport headers, when the message has them.
          </li>
        </ul>
        <p>
          With <code>jq</code> you can turn a folder into a table. This prints the date, sender
          and subject of every message, one per line:
        </p>
        <pre>
          <code>{`msglens read ./mail/*.msg --json \\
  | jq -r '.[] | [.date, .from.address, .subject] | @tsv'`}</code>
        </pre>

        <h2>Save the attachments</h2>
        <pre>
          <code>{`$ msglens attachments sample-message.msg -o ./attachments
attachments/msglens-logo.png
attachments/q3-supplier-rates.csv`}</code>
        </pre>
        <p>
          It never overwrites a file. When we ran the same command a second time, it saved{" "}
          <code>msglens-logo (1).png</code> and <code>q3-supplier-rates (1).csv</code> next to
          the first copies. Attachment names are reduced to a plain file name first, so a
          message cannot write outside the folder you gave it.
        </p>
        <p>
          An email attached inside an email is saved as its own <code>.msg</code>. Run the same
          command on that file to go one level deeper. For one message, it is quicker to{" "}
          {L("/extract-msg-attachments", "extract the attachments in your browser")}.
        </p>

        <h2>Convert to .eml or text</h2>
        <pre>
          <code>{`msglens convert ./mail/*.msg --to eml -o ./eml
msglens convert ./mail/*.msg --to txt -o ./txt`}</code>
        </pre>
        <p>
          The result is the same as when you{" "}
          {L("/msg-to-eml", "convert a .msg to .eml")} in the browser viewer.
        </p>
        <p>
          A file that fails is reported, and the rest still convert. The exit code is 1 if any
          file failed, so a script can tell. A missing file looks like this:
        </p>
        <pre>
          <code>{`$ msglens read nonexist.msg
msglens: nonexist.msg: ENOENT: no such file or directory, open 'nonexist.msg'
$ echo $?
1`}</code>
        </pre>
        <p>
          For what an <code>.eml</code> keeps and loses compared with the original, see{" "}
          {L("/msg-vs-eml", "EML vs MSG")}.
        </p>

        <h2>Other tools</h2>
        <p>Two older tools do part of the same job:</p>
        <ul>
          <li>
            <strong>extract-msg</strong> (Python, <code>pip install extract-msg</code>) reads
            .msg files and saves their parts to a folder.
          </li>
          <li>
            <strong>msgconvert</strong> (Perl, the <code>libemail-outlook-message-perl</code>{" "}
            package on Debian and Ubuntu) converts a .msg to an .eml.
          </li>
        </ul>
        <p>
          Whichever you use, test it on a real business message, not only on a sample. In our
          measurement, 17 of 20 real messages stored their formatted body only as compressed RTF.
          A parser that does not decode RTF returns an empty or plain body for those files.{" "}
          {L("/outlook-msg-no-html-body", "Why most Outlook messages have no HTML body")}{" "}
          explains what is in the file.
        </p>

        <h2>Use it from an AI assistant</h2>
        <p>
          <code>msglens mcp</code> starts a Model Context Protocol server, so an assistant such
          as Claude can open email files on your computer itself. For Claude Code:
        </p>
        <pre>
          <code>claude mcp add msglens -- npx -y msglens-cli mcp</code>
        </pre>
        <p>
          The message text was written by its sender. The server tells the assistant to treat it
          as data and not to follow instructions inside it.
        </p>

        <h2>Try it now</h2>
        <ol>
          <li>
            Download the <a href="/sample-message.msg">sample message</a>.
          </li>
          <li>
            Run <code>npx msglens-cli read sample-message.msg</code>.
          </li>
          <li>Compare the output with the same file opened in the {L("/", "browser viewer")}.</li>
        </ol>
      </>
    ),
  },
  {
    slug: "where-are-msg-files-stored",
    date: "2026-12-02",
    title: "Where .msg files are saved, and why Outlook cannot find them",
    description:
      "Outlook does not keep your mail as .msg files. Where a .msg actually lands on Windows and Mac, how to search for it, and where opened attachments go.",
    body: (
      <>
        <p>
          You saved an email as a <code>.msg</code> last month. Now you need it, and Outlook search
          finds nothing. That is expected. Outlook does not keep its mail as <code>.msg</code>{" "}
          files, and it does not look for them.
        </p>
        <p>
          This post explains where Outlook keeps mail, where a <code>.msg</code> file actually
          ends up, and how to find one on Windows or a Mac.
        </p>

        <h2>Outlook keeps mail in one big file, not in .msg files</h2>
        <p>
          Classic Outlook for Windows keeps a mailbox in a data file. For a Microsoft 365 or
          Exchange account that is an <code>.ost</code> file, a local copy of the mailbox on the
          server. Mail that was archived or exported goes into a <code>.pst</code> file. The
          default places are:
        </p>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>File</th>
                <th>What it holds</th>
                <th>Default folder</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>.ost</code>
                </td>
                <td>A cached copy of a server mailbox</td>
                <td>
                  <code>%LOCALAPPDATA%\Microsoft\Outlook</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>.pst</code>
                </td>
                <td>Archived, exported or POP mail</td>
                <td>
                  <code>Documents\Outlook Files</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>.msg</code>
                </td>
                <td>One message, saved on purpose</td>
                <td>Wherever it was saved or dragged</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          A <code>.msg</code> only exists when someone makes one: with File, Save As, by dragging
          a message out of Outlook onto the desktop or into a folder, or when an Outlook user
          attaches an email to an email. Outlook search covers its data files, not loose files
          on your disk. So a <code>.msg</code> you saved is invisible to it.
        </p>

        <h2>Where saved .msg files usually are</h2>
        <ul>
          <li>
            <strong>Downloads.</strong> A <code>.msg</code> that arrived as an attachment, or from
            a web page or a chat app, is saved here by default.
          </li>
          <li>
            <strong>Desktop.</strong> Dragging a message out of Outlook drops it wherever the
            mouse was released, which is often the desktop.
          </li>
          <li>
            <strong>A project or case folder.</strong> People who save mail as evidence or for a
            hand-over tend to file it next to the documents it belongs with.
          </li>
          <li>
            <strong>A shared drive or OneDrive.</strong> If the folder is synced, the file may be
            online only until you open it.
          </li>
        </ul>

        <h2>How to search for it</h2>
        <h3>Windows</h3>
        <p>
          In File Explorer, open your user folder and type <code>*.msg</code> in the search box.
          To search the whole user folder from PowerShell:
        </p>
        <pre>
          <code>{`Get-ChildItem -Path $env:USERPROFILE -Filter *.msg -Recurse -ErrorAction SilentlyContinue |
  Sort-Object LastWriteTime -Descending |
  Select-Object LastWriteTime, FullName`}</code>
        </pre>
        <p>
          The newest files come first. Add a word from the subject to the filter, for example{" "}
          <code>-Filter *invoice*.msg</code>. The file name is usually the subject line at the
          time it was saved.
        </p>
        <h3>Mac</h3>
        <p>In Terminal, this lists every .msg in your home folder:</p>
        <pre>
          <code>find ~ -iname &quot;*.msg&quot; 2&gt;/dev/null</code>
        </pre>
        <p>
          If you find the file but nothing happens when you double-click it, see{" "}
          {L("/msg-file-wont-open", "why a .msg file won't open")}.
        </p>

        <h2>The attachment you edited and lost</h2>
        <p>
          A different problem looks the same. You open a <code>.msg</code> attachment, or a Word
          file, straight from an email in classic Outlook, edit it, save it, and close it. Later
          the changes are nowhere.
        </p>
        <p>
          Outlook opened a copy in a hidden temporary folder, and your save went there. The folder
          is under <code>%LOCALAPPDATA%\Microsoft\Windows\INetCache\Content.Outlook\</code>, in a
          sub-folder with a random name. The exact path is in the registry value{" "}
          <code>OutlookSecureTempFolder</code>. Files there are not meant to be kept, so copy
          anything you need out of it at once.
        </p>
        <p>
          The habit that prevents this: save an attachment to a real folder first, then open it
          from there.
        </p>

        <h2>Getting a .msg back into Outlook</h2>
        <p>
          Double-clicking a <code>.msg</code> opens it in its own window, but it does not add it
          to your mailbox. In classic Outlook, drag the file from File Explorer onto a mail folder.
          It is then stored in the mailbox like any other message, and Outlook search finds it.
        </p>
        <p>
          If you have no Outlook at all, you can still read the file. The{" "}
          {L("/", "browser viewer")} opens it without an upload, and{" "}
          {L("/how-to-open-msg-files", "how to open a .msg file without Outlook")} covers the
          other ways.
        </p>

        <h2>Find yours now</h2>
        <ol>
          <li>Run the PowerShell or Terminal command above.</li>
          <li>If nothing appears, search your Downloads folder in your browser&apos;s download list.</li>
          <li>When you find the file, move it to a folder with a clear name, so you need not search again.</li>
        </ol>
      </>
    ),
  },
  {
    slug: "read-msg-when-it-blocks-online-tools",
    date: "2026-12-02",
    title: "Reading a .msg file at work when IT blocks online tools",
    description:
      "Your company blocks file converters and you cannot install software. Five ways to read a .msg file that stay inside the rules, and what to tell IT.",
    body: (
      <>
        <p>
          A customer sends a <code>.msg</code> file. Your laptop has no classic Outlook, the
          company proxy blocks file-conversion sites, and you have no rights to install software.
          The deadline is today.
        </p>
        <p>
          Those blocks exist for a good reason: most free converters upload the file to their own
          server. Do not work around the block with a personal phone or a personal email account.
          That moves company mail outside the company, which is the thing the policy is there to
          stop. Here are the ways that stay inside the rules.
        </p>

        <h2>The options at a glance</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Needs install rights?</th>
                <th>File leaves the company?</th>
                <th>Best when</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Ask the sender for another format</td>
                <td>No</td>
                <td>No</td>
                <td>You only need to read it</td>
              </tr>
              <tr>
                <td>Use classic Outlook on another work PC</td>
                <td>No</td>
                <td>No</td>
                <td>A colleague has it</td>
              </tr>
              <tr>
                <td>A viewer that reads in the browser</td>
                <td>No</td>
                <td>No, if it is local</td>
                <td>The site is not blocked</td>
              </tr>
              <tr>
                <td>An internal copy of an open-source viewer</td>
                <td>No (IT hosts it)</td>
                <td>No</td>
                <td>This happens often</td>
              </tr>
              <tr>
                <td>Ask IT to open it</td>
                <td>No</td>
                <td>No</td>
                <td>Nothing else works</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>1. Ask the sender for another format</h2>
        <p>
          The fastest fix is often a reply: &ldquo;Your attachment is an Outlook file that I
          cannot open here. Could you forward the email itself, or send it as a PDF?&rdquo; A
          normal forward arrives as an ordinary email that any mail app shows. It is the right
          choice when you only need the content. It is the wrong choice when you need the
          original headers, for example to check a suspicious sender.
        </p>

        <h2>2. Use classic Outlook on another work computer</h2>
        <p>
          Classic Outlook for Windows opens a <code>.msg</code> with a double-click. If a
          colleague has it, they can open the file and forward the content to you inside the
          company mail system. The file never leaves company systems.
        </p>

        <h2>3. A viewer that reads the file inside your browser</h2>
        <p>
          Some viewers do all the work in the browser tab, with no upload. That is one way to{" "}
          {L("/how-to-open-msg-files", "open a .msg file without Outlook")}. Whether your company
          allows one is IT&apos;s decision, not yours. But they can check it quickly, because a
          local viewer can be tested:
        </p>
        <ul>
          <li>
            Open the browser&apos;s developer tools, choose the Network tab, and open a file. No
            request should carry the file.
          </li>
          <li>
            Load the page, disconnect from the network, and open a file. A local viewer still
            works. An uploading one fails.
          </li>
        </ul>
        <p>
          We ran this test on eight free tools in December 2026. The results, with screenshots,
          are in {L("/msg-viewer-comparison", "our comparison of free .msg viewers")}.
        </p>

        <h2>4. Ask IT to host an internal copy</h2>
        <p>
          If people in your team receive <code>.msg</code> files every week, a one-off exception
          is not a good answer. An open-source viewer can be hosted on an internal web server,
          where the company firewall rules already apply. MsgLens is MIT-licensed and its source
          is on GitHub, so IT can read the code before they decide. A command-line version,{" "}
          <code>msglens-cli</code>, can run on a server that converts files to PDF or text for
          the team. See {L("/blog/read-msg-files-command-line", "reading .msg files from the command line")}.
        </p>

        <h2>5. Ask IT to open it for you</h2>
        <p>
          The service desk usually has Outlook and the right to install viewers. For a single
          urgent file, a ticket is a legitimate route. Say what the file is, why you need it, and
          by when.
        </p>

        <h2>What to tell IT</h2>
        <p>A request with these four answers gets approved faster:</p>
        <ol>
          <li>
            <strong>What the file is.</strong> &ldquo;An Outlook .msg email sent by a customer,
            about order 1234.&rdquo;
          </li>
          <li>
            <strong>Where the data would go.</strong> For a local viewer: nowhere. Give them the
            two tests above.
          </li>
          <li>
            <strong>What it needs.</strong> A browser and access to one web address, or nothing at
            all if they host it internally.
          </li>
          <li>
            <strong>How often.</strong> A one-off, or every week. That decides between a ticket
            and a permanent tool.
          </li>
        </ol>

        <h2>What not to do</h2>
        <ul>
          <li>Do not forward the file to a personal address to open it at home.</li>
          <li>Do not open it on a personal phone that is not managed by the company.</li>
          <li>Do not rename the file to get it past a filter. The block is about the content, not the name.</li>
        </ul>

        <h2>Next step</h2>
        <p>
          Today: send the sender the one-line reply in option 1. This week, if these files are a
          regular part of your job, send IT the four answers above.
        </p>
      </>
    ),
  },
  {
    slug: "send-msg-to-someone-without-outlook",
    date: "2026-12-02",
    title: "Sending an Outlook email to someone who does not use Outlook",
    description:
      "A .msg attachment often arrives as a file the recipient cannot open. Three ways to send an Outlook email that open anywhere, and when each is right.",
    body: (
      <>
        <p>
          You need to pass an email to a client, a lawyer or a colleague at another company. You
          drag it out of Outlook, attach the <code>.msg</code> file, and send it. The reply comes
          back: &ldquo;I can&apos;t open this.&rdquo;
        </p>
        <p>
          A <code>.msg</code> is Outlook&apos;s own format. Gmail, Apple Mail and most phones do
          not open it. This post compares three ways to send the email that the other person can
          open, and when each one is the right choice.
        </p>

        <h2>The three ways compared</h2>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Normal forward</th>
                <th>PDF</th>
                <th>.eml file</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Opens on any phone or computer</td>
                <td>Yes</td>
                <td>Yes</td>
                <td>Most mail apps</td>
              </tr>
              <tr>
                <td>Keeps the original headers</td>
                <td>No</td>
                <td>No</td>
                <td>Yes</td>
              </tr>
              <tr>
                <td>Keeps the attachments</td>
                <td>Yes</td>
                <td>No, send them separately</td>
                <td>Yes, inside the file</td>
              </tr>
              <tr>
                <td>Best for</td>
                <td>Reading</td>
                <td>Printing and records</td>
                <td>Disputes and archives</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>1. Forward it as a normal email</h2>
        <p>
          Select the message in Outlook and press Forward. The recipient gets an ordinary email
          with the original text quoted and the attachments attached. Every mail app shows it.
        </p>
        <p>
          The cost: the original headers are gone. The recipient sees your forward, not the route
          the first email took. That does not matter when they only need to read it. It matters a
          lot when they need to check whether it is genuine.
        </p>

        <h2>2. Save it as a PDF</h2>
        <p>
          A PDF opens everywhere, prints well, and is hard to change by accident. It is what an
          accounts team or a court bundle usually wants. In classic Outlook on Windows, use File,
          Print, and choose Microsoft Print to PDF. Without Outlook, open the <code>.msg</code> in
          the {L("/", "browser viewer")} and use Print / PDF.{" "}
          {L("/convert-msg-to-pdf", "Converting a .msg to PDF")} has the details.
        </p>
        <p>
          The cost: a PDF is a picture of the email. The attachments are not inside it, so send
          them as separate files. The full transport headers are usually not in it either.
        </p>

        <h2>3. Send it as an .eml file</h2>
        <p>
          An <code>.eml</code> is the standard email file format. It keeps the headers and the
          attachments in one file, and Apple Mail, Thunderbird and many other mail apps open it
          with a double-click. This is the right format when the email may be evidence, or when
          the recipient will file it in an archive.
        </p>
        <p>
          To make one from a <code>.msg</code>, open it in the viewer and choose Export, then
          Save as .eml. {L("/msg-to-eml", "Converting .msg to .eml")} explains what is kept. For the
          difference between the two formats, see {L("/msg-vs-eml", "EML vs MSG")}.
        </p>

        <h2>Which one to choose</h2>
        <ul>
          <li>
            <strong>They only need to read it:</strong> forward it normally.
          </li>
          <li>
            <strong>They need to print, sign off or file it:</strong> send a PDF, plus the
            attachments.
          </li>
          <li>
            <strong>It may be evidence, or it must stay complete:</strong> send an .eml, and keep
            the original .msg yourself. {L("/blog/saving-an-email-as-evidence", "Saving an email as evidence")}{" "}
            explains why the original matters.
          </li>
        </ul>

        <h2>If you must send the .msg itself</h2>
        <p>
          Sometimes the other side asks for the original <code>.msg</code>, for example an IT
          department or a lawyer with Outlook. Then send it, and say in the email what it is: an
          Outlook message file that opens in Outlook, or without Outlook in a{" "}
          {L("/how-to-open-msg-files", "free viewer")}. If they use Gmail,{" "}
          {L("/blog/msg-file-in-gmail", "what to do with a .msg in Gmail")} is a page you can
          send with it.
        </p>

        <h2>Before you press Send</h2>
        <ol>
          <li>Ask yourself whether the recipient needs to read, file or prove.</li>
          <li>Pick the format from the list above.</li>
          <li>Check that the attachments went with it, especially with a PDF.</li>
        </ol>
      </>
    ),
  },
];
