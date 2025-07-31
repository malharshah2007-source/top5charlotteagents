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
  cc?: string | string[];
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    const emailData: any = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    };
    
    if (params.cc) {
      emailData.cc = params.cc;
    }
    
    console.log('Sending email via SendGrid:', {
      to: emailData.to,
      cc: emailData.cc,
      from: emailData.from,
      subject: emailData.subject,
    });
    
    const result = await sgMail.send(emailData);
    console.log('SendGrid send result:', result[0]?.statusCode);
    return true;
  } catch (error: any) {
    console.error('SendGrid email error:', error);
    if (error.response) {
      console.error('SendGrid error response:', error.response.body);
    }
    return false;
  }
}

export async function sendContactFormEmail(data: {
  name: string;
  email: string;
  phone?: string | null;
  goals?: string | null;
}): Promise<boolean> {
  const website = 'top5charlotteagents.com';
  
  console.log('Preparing to send contact form email:', {
    to: 'Hello@mattstoneteam.com',
    cc: 'mattstoneteam@followupboss.me',
    from: 'hello@mattstoneteam.com',
    subject: `New Contact Form Submission from ${data.name} - ${website}`,
  });
  
  const emailText = `
New contact form submission from ${website}:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Goals: ${data.goals || 'Not provided'}
Website: ${website}

Submitted at: ${new Date().toLocaleString()}
  `;

  const emailHtml = `
<h2>New Contact Form Submission</h2>
<div style="background-color: #f8f9fa; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
  <p style="margin: 0; font-size: 16px; color: #1a365d;"><strong>Website:</strong> <span style="background-color: #ffd700; padding: 4px 8px; border-radius: 4px; font-weight: bold;">${website}</span></p>
</div>
<p><strong>Name:</strong> ${data.name}</p>
<p><strong>Email:</strong> ${data.email}</p>
<p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
<p><strong>Goals:</strong> ${data.goals || 'Not provided'}</p>
<p><strong>Submitted at:</strong> ${new Date().toLocaleString()}</p>
  `;

  const result = await sendEmail({
    to: 'Hello@mattstoneteam.com',
    cc: 'mattstoneteam@followupboss.me',
    from: 'hello@mattstoneteam.com', // Using verified SendGrid sender
    subject: `New Contact Form Submission from ${data.name} - ${website}`,
    text: emailText,
    html: emailHtml,
  });
  
  console.log('Contact form email send result:', result);
  return result;
}