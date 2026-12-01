import Link from "next/link";
import { localizedPath } from "@/lib/site";

const L = (path: string, children: React.ReactNode) => (
  <Link href={localizedPath(path, "en")}>{children}</Link>
);

/** A screenshot taken during the test, with what it proves underneath. */
const Shot = ({ file, alt, caption }: { file: string; alt: string; caption: string }) => (
  <figure>
    {/* Static export with unoptimized images: a plain img is what next/image would emit. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/compare/${file}`} alt={alt} width={1000} height={553} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>
);

/**
 * Names other tools, so every claim here is one that was checked, dated and can
 * be re-checked by the reader. What was not tested says so.
 *
 * Method (2 December 2026): the public sample at /sample-message.msg (15,872
 * bytes, every name in it fictional) was opened in each tool in a clean browser
 * profile while the network log was recorded. Re-run it the same way before
 * changing a row, and add a line to the change log at the bottom.
 */
export const enCompare = {
  title: "Free .msg viewers compared (2026): which upload your email?",
  description:
    "Eight free .msg viewers and converters tested on 2 December 2026 with the same sample file: which upload it, where it goes, size limits, and how to check any tool.",
  intro:
    "Short answer: we opened the same sample .msg in every tool and recorded the network traffic. Four of the seven tools still online uploaded the file to their own servers. Three read it inside the browser and sent nothing. If the email is confidential, use one of those three, or check any tool yourself in under a minute.",
  body: (
    <>
      <h2>The comparison</h2>
      <p>
        Last checked on <strong>2 December 2026</strong>. Method: we opened our public{" "}
        <a href="/sample-message.msg">sample message</a> (15,872 bytes, every name and figure in
        it fictional) in each tool, with the browser&apos;s network log recording. &ldquo;Uploaded&rdquo;
        means we saw the file leave the browser in a request. The evidence for each tool is
        below the table.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Tool</th>
              <th>Where your file goes</th>
              <th>Size limit</th>
              <th>Formats and attachments</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>MsgLens (this site)</td>
              <td>Stays in your browser</td>
              <td>100 MB</td>
              <td>.msg, .eml, winmail.dat; attachments; PDF and .eml export</td>
              <td>Open source (MIT)</td>
            </tr>
            <tr>
              <td>msgReader (rasalas.github.io)</td>
              <td>Stays in your browser</td>
              <td>Not stated</td>
              <td>.msg, .eml, several at once; attachments</td>
              <td>Open source (MIT)</td>
            </tr>
            <tr>
              <td>msg-viewer.pages.dev</td>
              <td>Stays in your browser</td>
              <td>Not stated</td>
              <td>.msg only; attachments (names not shown)</td>
              <td>Open source (MIT)</td>
            </tr>
            <tr>
              <td>Aspose MSG Reader</td>
              <td>Uploaded; stored on Amazon S3 with a 24-hour link</td>
              <td>Not stated</td>
              <td>.msg (separate pages for .eml, .pst, .ost, .mbox); PDF, DOC, TXT download</td>
              <td>Closed</td>
            </tr>
            <tr>
              <td>GroupDocs Viewer</td>
              <td>Uploaded; rendered to HTML on its server</td>
              <td>20 MB</td>
              <td>.msg among 170+ formats; PDF download is a paid feature</td>
              <td>Closed</td>
            </tr>
            <tr>
              <td>CoolUtils MSG Viewer</td>
              <td>Uploaded; it says files are deleted &ldquo;shortly afterward&rdquo;</td>
              <td>Not stated</td>
              <td>.msg, .eml, winmail.dat; attachments; PDF and .eml export</td>
              <td>Closed</td>
            </tr>
            <tr>
              <td>Zamzar (MSG to PDF)</td>
              <td>Uploaded; it says files are stored for 24 hours</td>
              <td>1 MB free</td>
              <td>A converter: PDF, DOC, RTF, TXT, HTML, JPG, TIFF, EML, PST</td>
              <td>Closed</td>
            </tr>
            <tr>
              <td>Encryptomatic Viewer</td>
              <td>No longer online (see below)</td>
              <td>n/a</td>
              <td>The free web viewer now redirects to paid Windows software</td>
              <td>Closed</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        &ldquo;Not stated&rdquo; means the tool&apos;s page gives no limit. We did not test the
        limits with large files.
      </p>

      <h2>What we saw, tool by tool</h2>

      <h3>MsgLens</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> No request carried the file. After the
        file opened, the page sent one 376-byte usage event to Mixpanel. It holds the
        format (<code>msg</code>), whether it parsed, and a random visit id. It does not
        hold the file name, size or any content. The page also loads Google AdSense. We
        list this because you will see both in your own network log.
      </p>

      <h3>msgReader (rasalas.github.io/msg-reader)</h3>
      <p>
        <strong>Checked 2 December 2026, version 1.12.4.</strong> Opening the file made no
        network request at all. It showed the sender, the recipient, the bold text, the
        inline logo and the CSV attachment. The table kept its rows but lost its borders,
        because the message&apos;s own stylesheet was not applied. It is the most complete of
        the other local tools we found, and its source is on GitHub.
      </p>
      <Shot
        file="msgreader-2026-12.webp"
        alt="msgReader showing the sample message with its table, recipient and attachment"
        caption="msgReader, 2 December 2026: the sample opened with no network request."
      />

      <h3>msg-viewer.pages.dev</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> No request carried the file. The page
        sends Google Analytics events, which are small and hold no file data. It showed the
        message&apos;s plain-text body, so the table was lost. The recipient line was empty,
        and both attachments were labelled &ldquo;undefined&rdquo;.
      </p>
      <Shot
        file="msgviewer-pages-2026-12.webp"
        alt="msg-viewer.pages.dev showing the sample as plain text with attachments named undefined"
        caption="msg-viewer.pages.dev, 2 December 2026: local, but plain text only and no attachment names."
      />

      <h3>Aspose MSG Reader</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> The file went to{" "}
        <code>api.products.aspose.app/email/api/file/upload</code> as a 16,175-byte{" "}
        <code>POST</code>. The server&apos;s reply was a download link for the file in an
        Amazon S3 bucket (region us-west-2), valid for 86,400 seconds, which is 24 hours.
        The page itself says &ldquo;the file is uploaded to the server&rdquo;. The message was
        shown as page images rendered on the server.
      </p>
      <Shot
        file="aspose-2026-12.webp"
        alt="Aspose viewer showing the sample message as rendered page images"
        caption="Aspose, 2 December 2026: rendered as JPG pages after upload."
      />

      <h3>GroupDocs Viewer</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> The file went to{" "}
        <code>api.groupdocs.app/viewer/upload</code> as a 16,079-byte <code>POST</code>. The
        page then loaded the rendered message as <code>page_1.html</code> from the same
        server. The upload box says &ldquo;size up to 20 MB&rdquo;. The PDF download carries a
        premium badge. GroupDocs and Aspose share a company footer (Aspose Pty Ltd).
      </p>
      <Shot
        file="groupdocs-2026-12.webp"
        alt="GroupDocs viewer showing the sample message after upload"
        caption="GroupDocs, 2 December 2026: the message after upload and server-side rendering."
      />

      <h3>CoolUtils MSG Viewer</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> The file went to{" "}
        <code>service5.coolutils.org/upload_v.php</code>. The page says files are deleted
        &ldquo;shortly afterward&rdquo;. In September its MSG to PDF page said within 24 hours.
        The preview showed the body and table, but the recipient line was empty.
      </p>
      <Shot
        file="coolutils-2026-12.webp"
        alt="CoolUtils viewer showing the sample message with an empty To line"
        caption="CoolUtils, 2 December 2026: upload complete, and the To line is blank."
      />

      <h3>Zamzar</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> The file went to{" "}
        <code>www.zamzar.com/uploader/convert.php</code> as a <code>POST</code>. The result
        page says files are stored for 24 hours. Free use is limited to 1 MB per file. Our
        MSG to PDF conversion came back as a .zip download.
      </p>
      <Shot
        file="zamzar-2026-12.webp"
        alt="Zamzar result page offering the converted file and saying files are stored for 24 hours"
        caption="Zamzar, 2 December 2026: the converted file, stored on its server for 24 hours."
      />

      <h3>Encryptomatic Viewer</h3>
      <p>
        <strong>Checked 2 December 2026.</strong> The free web viewer at{" "}
        <code>encryptomatic.com/viewer/</code> now returns a 301 redirect to a page that
        sells Windows desktop viewers. In September it took a form upload with a 75 MB
        limit. There is nothing left to test.
      </p>

      <h3>Not included</h3>
      <p>
        CloudConvert has no MSG converter: its <code>/msg-to-pdf</code> page returns 404.
        Browser extensions and Google Drive add-ons were left out, because testing them
        means installing them or granting access to an account.
      </p>

      <h2>Why it matters for email in particular</h2>
      <p>
        A saved .msg is rarely a newsletter. It is a forwarded offer letter, a contract
        thread, a complaint with the customer&apos;s details in the signature. Uploading it
        to read it hands a complete copy, headers and attachments included, to a server you
        know nothing about. A deletion promise may well be kept, but it is a promise; a
        viewer that never sends the file does not need one.
      </p>

      <h2>How to check any viewer yourself</h2>
      <ol>
        <li>
          Open the viewer, then open your browser&apos;s developer tools (F12, or
          Cmd+Option+I on a Mac) and choose the <strong>Network</strong> tab.
        </li>
        <li>Open a .msg file in the viewer.</li>
        <li>
          Look for a request the size of your file, usually a <code>POST</code>. If there is
          one, the file was uploaded. If the only requests are small ones for scripts or
          ads, it was read locally.
        </li>
        <li>
          Stronger test: load the viewer, disconnect from the network, then open a file. A
          local viewer still works; an uploading one cannot.
        </li>
      </ol>

      <h2>When uploading is fine</h2>
      <p>
        For a message you would happily post publicly, any of these tools will do, and a
        converter such as Zamzar or CoolUtils offers output formats a viewer does not. The
        choice only matters when the content is private, which for saved email is most of
        the time.
      </p>

      <h2>Change log</h2>
      <ul>
        <li>
          <strong>2 December 2026:</strong> re-tested every tool with the sample file and a
          network log. Added msgReader, Aspose MSG Reader, GroupDocs Viewer and Zamzar.
          Encryptomatic: the free web viewer is gone (301 to paid software). CoolUtils:
          moved to its MSG Viewer page; deletion wording changed from &ldquo;within 24
          hours&rdquo; to &ldquo;shortly afterward&rdquo;. msg-viewer.pages.dev: noted that
          it shows plain text only. MsgLens: listed its usage event.
        </li>
        <li>
          <strong>30 September 2026:</strong> first version, four tools, checked by reading
          each site&apos;s page and upload code without uploading a file.
        </li>
      </ul>

      <h2>Related</h2>
      <ul>
        <li>{L("/how-to-open-msg-files", "How to open a .msg file without Outlook")}</li>
        <li>{L("/outlook-msg-no-html-body", "Why most Outlook messages have no HTML body")}</li>
        <li>{L("/msg-vs-eml", "EML vs MSG: which format to save as")}</li>
        <li>{L("/about", "How MsgLens reads files in the browser, and how to verify it")}</li>
      </ul>
    </>
  ),
};
