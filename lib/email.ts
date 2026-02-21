import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export async function sendJobPostConfirmation(email: string, jobTitle: string, editToken: string) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const editLink = `${baseUrl}/edit-job?token=${editToken}`;

    const html = `
    <div style="font-family: system-ui, sans-serif; max-width: 560px; margin: 0 auto; padding: 2rem;">
      <h2 style="color: #2563eb;">Your job post has been received</h2>
      <p>Thanks for posting <strong>${jobTitle}</strong> on JobSeeker.</p>
      <p>Your job will be reviewed by our team and published once approved.</p>
      <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 1.5rem 0;" />
      <p><strong>Edit or delete your job post anytime:</strong></p>
      <p><a href="${editLink}" style="display: inline-block; padding: 0.6rem 1.2rem; background: #2563eb; color: #fff; border-radius: 6px; text-decoration: none; font-weight: 600;">Edit Your Job Post</a></p>
      <p style="font-size: 0.85rem; color: #6b7280; margin-top: 1rem;">
        Save this link — it is the only way to access and edit your anonymous post.
      </p>
      <p style="font-size: 0.8rem; color: #9ca3af;">
        Direct link: <a href="${editLink}">${editLink}</a>
      </p>
    </div>
  `;

    try {
        await transporter.sendMail({
            from: process.env.SMTP_FROM || '"JobSeeker" <noreply@jobseeker.dev>',
            to: email,
            subject: `Your job post has been received — ${jobTitle}`,
            html,
        });
        console.log(`[Email] Confirmation sent to ${email}`);
    } catch (err) {
        console.error('[Email] Failed to send confirmation:', err);
        // Don't throw — email failure shouldn't block job creation
    }
}
