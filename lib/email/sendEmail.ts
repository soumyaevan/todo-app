import * as postmark from "postmark";
export async function sendEmail({ to, url }: { to: string; url: string }) {
  try {
    const client = new postmark.ServerClient(process.env.POSTMARK_CLIENT_ID!);
    client.sendEmail({
      From: "soumya@soumyasen.dev",
      To: to,
      Subject: "Verify your email address",
      HtmlBody: `<p>Please verify by clicking the following link:</p><br/><a href=${url}>Verification Link</a>`,
      TextBody: "Hello from ToDo!",
      MessageStream: "outbound",
    });
  } catch (error) {
    console.error("Email error:", error);
    return { success: false };
  }
}
