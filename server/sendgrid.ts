import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await sgMail.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendContactFormEmail(data: {
  name: string;
  email: string;
  phone?: string | null;
  goals?: string | null;
}): Promise<boolean> {
  const emailText = `
New contact form submission:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Goals: ${data.goals || 'Not provided'}

Submitted at: ${new Date().toLocaleString()}
  `;

  const emailHtml = `
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> ${data.name}</p>
<p><strong>Email:</strong> ${data.email}</p>
<p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
<p><strong>Goals:</strong> ${data.goals || 'Not provided'}</p>
<p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
  `;

  return await sendEmail({
    to: 'Hello@mattstoneteam.com',
    from: 'hello@mattstoneteam.com', // Using verified SendGrid sender
    subject: `New Contact Form Submission from ${data.name}`,
    text: emailText,
    html: emailHtml,
  });
}