import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const formType = formData.get("formType") as string || "detailed";
    
    // Retrieve values
    const fullName = formData.get("fullName") as string || "";
    const companyName = formData.get("companyName") as string || "";
    const emailAddress = formData.get("emailAddress") as string || "";
    const countryCode = formData.get("countryCode") as string || "";
    const phoneNumber = formData.get("phoneNumber") as string || "";
    const productCategory = formData.get("productCategory") as string || "";
    const productDescription = formData.get("productDescription") as string || "";
    const productLink = formData.get("productLink") as string || "";
    const estimatedQuantity = formData.get("estimatedQuantity") as string || "";
    const targetBudget = formData.get("targetBudget") as string || "";
    const deliveryPostcode = formData.get("deliveryPostcode") as string || "";
    const additionalRequirements = formData.get("additionalRequirements") as string || "";
    
    const file = formData.get("photoFile") as File | null;
    
    // Construct HTML template
    let htmlContent = "";
    let subject = "";

    if (formType === "detailed") {
      subject = `[Detailed RFQ] New Sourcing Request from ${fullName}`;
      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 5px;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-top: 0;">New Sourcing Request (Detailed RFQ)</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold; width: 35%;">Full Name</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Company Name</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${companyName || "N/A"}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Email Address</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;"><a href="mailto:${emailAddress}">${emailAddress}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Phone Number</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${countryCode} ${phoneNumber}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Product Category</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${productCategory}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Product Description</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${productDescription}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Product Link</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${productLink ? `<a href="${productLink}" target="_blank">${productLink}</a>` : "N/A"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Estimated Quantity (MOQ)</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${estimatedQuantity || "N/A"}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Target Budget</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${targetBudget || "N/A"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Delivery Postcode</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${deliveryPostcode || "N/A"}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Additional Requirements</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${additionalRequirements || "N/A"}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold;">Photo / Attachment</td>
              <td style="padding: 10px; border: 1px solid #eaeaea;">${file && file.size > 0 ? `Attached (${file.name})` : "None"}</td>
            </tr>
          </table>
        </div>
      `;
    } else {
      const activeTab = formData.get("activeTab") as string || "photo";
      subject = `[Quick RFQ] New Sourcing Request (${activeTab})`;
      
      let detailRow = "";
      if (activeTab === "link") {
        detailRow = `
          <tr style="background-color: #f9f9f9;">
            <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold; width: 35%;">Product Link</td>
            <td style="padding: 10px; border: 1px solid #eaeaea;"><a href="${productLink}" target="_blank">${productLink}</a></td>
          </tr>
        `;
      } else if (activeTab === "description") {
        detailRow = `
          <tr style="background-color: #f9f9f9;">
            <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold; width: 35%;">Product Description</td>
            <td style="padding: 10px; border: 1px solid #eaeaea;">${productDescription}</td>
          </tr>
        `;
      } else {
        detailRow = `
          <tr style="background-color: #f9f9f9;">
            <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold; width: 35%;">Product Photo</td>
            <td style="padding: 10px; border: 1px solid #eaeaea;">${file && file.size > 0 ? `Attached (${file.name})` : "No photo attached"}</td>
          </tr>
        `;
      }

      htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 5px;">
          <h2 style="color: #1a1a1a; border-bottom: 2px solid #D4AF37; padding-bottom: 10px; margin-top: 0;">New Sourcing Request (Quick RFQ)</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background-color: #f9f9f9;">
              <td style="padding: 10px; border: 1px solid #eaeaea; font-weight: bold; width: 35%;">Submission Method</td>
              <td style="padding: 10px; border: 1px solid #eaeaea; text-transform: uppercase;">${activeTab}</td>
            </tr>
            ${detailRow}
          </table>
        </div>
      `;
    }

    // Attachments handling
    const attachments = [];
    if (file && file.size > 0) {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      attachments.push({
        filename: file.name,
        content: buffer,
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Missing RESEND_API_KEY environment variable" }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    
    const toEmailString = process.env.RFQ_RECEIVER_EMAIL || "manikantrevankar799@gmail.com, sales@thesupplyhut.com";
    const toEmails = toEmailString.split(",").map(e => e.trim());
    const fromEmail = process.env.RFQ_FROM_EMAIL || "sales@thesupplyhut.com";

    const { data, error } = await resend.emails.send({
      from: `The Supply Hut <${fromEmail}>`,
      to: toEmails,
      subject: subject,
      html: htmlContent,
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    console.error("Server API error:", err);
    return NextResponse.json({ error: err.message || "Failed to process request" }, { status: 500 });
  }
}
