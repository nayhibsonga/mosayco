import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, projectType, budget, message } = body;

    // Validación básica
    if (!name || !email || !projectType || !message) {
      return NextResponse.json(
        { error: 'Faltan campos requeridos' },
        { status: 400 }
      );
    }

    // Enviar email
    const { data, error } = await resend.emails.send({
      from: 'Mosayco Studios <onboarding@resend.dev>', // Email verificado en Resend (usa este para pruebas)
      to: ['info@mosayco.com'], // Cambiar por tu email real
      replyTo: email,
      subject: `Nuevo contacto: ${projectType} - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: #000;
                color: #FFD600;
                padding: 30px;
                text-align: center;
              }
              .content {
                background: #f4f4f4;
                padding: 30px;
              }
              .field {
                margin-bottom: 20px;
              }
              .label {
                font-weight: bold;
                color: #000;
                text-transform: uppercase;
                font-size: 12px;
                letter-spacing: 1px;
              }
              .value {
                margin-top: 5px;
                color: #333;
              }
              .footer {
                text-align: center;
                padding: 20px;
                color: #666;
                font-size: 12px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>MOSAYCO STUDIOS</h1>
                <p>Nuevo mensaje de contacto</p>
              </div>
              <div class="content">
                <div class="field">
                  <div class="label">Nombre</div>
                  <div class="value">${name}</div>
                </div>
                <div class="field">
                  <div class="label">Email</div>
                  <div class="value"><a href="mailto:${email}">${email}</a></div>
                </div>
                ${phone ? `
                <div class="field">
                  <div class="label">Teléfono</div>
                  <div class="value">${phone}</div>
                </div>
                ` : ''}
                ${company ? `
                <div class="field">
                  <div class="label">Empresa</div>
                  <div class="value">${company}</div>
                </div>
                ` : ''}
                <div class="field">
                  <div class="label">Tipo de Proyecto</div>
                  <div class="value">${projectType}</div>
                </div>
                ${budget ? `
                <div class="field">
                  <div class="label">Presupuesto</div>
                  <div class="value">${budget}</div>
                </div>
                ` : ''}
                <div class="field">
                  <div class="label">Mensaje</div>
                  <div class="value">${message}</div>
                </div>
              </div>
              <div class="footer">
                <p>Este mensaje fue enviado desde el formulario de contacto de Mosayco Studios</p>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
      return NextResponse.json(
        { error: 'Error al enviar el email' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    );
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Error del servidor' },
      { status: 500 }
    );
  }
}
