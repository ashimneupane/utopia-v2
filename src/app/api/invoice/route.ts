import Stripe from "stripe";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sessionId = searchParams.get("session_id");

  if (!sessionId) {
    return Response.json({ error: "Missing session_id" }, { status: 400 });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    });

    if (session.payment_status !== "paid") {
      return Response.json({ error: "Payment not completed" }, { status: 400 });
    }

    const meta = session.metadata || {};
    const lineItems = session.line_items?.data || [];

    // Build PDF
    const pdf = await PDFDocument.create();
    const page = pdf.addPage([595, 842]); // A4
    const helvetica = await pdf.embedFont(StandardFonts.Helvetica);
    const helveticaBold = await pdf.embedFont(StandardFonts.HelveticaBold);

    const navy = rgb(15 / 255, 23 / 255, 42 / 255);
    const gold = rgb(200 / 255, 164 / 255, 85 / 255);
    const gray = rgb(100 / 255, 116 / 255, 139 / 255);
    const white = rgb(1, 1, 1);
    const lightBg = rgb(254 / 255, 253 / 255, 251 / 255);

    const W = 595;
    const margin = 50;
    const contentW = W - margin * 2;
    let y = 792; // start near top

    // ── Header band ──
    page.drawRectangle({ x: 0, y: y - 10, width: W, height: 70, color: navy });
    page.drawText("HIMALAYAN UTOPIA", {
      x: margin,
      y: y - 2,
      size: 18,
      font: helveticaBold,
      color: gold,
    });
    page.drawText("Invoice", {
      x: W - margin - helveticaBold.widthOfTextAtSize("Invoice", 18),
      y: y - 2,
      size: 18,
      font: helveticaBold,
      color: white,
    });

    // ── Invoice details ──
    y -= 50;
    const invoiceNo = `HU-${sessionId.slice(-8).toUpperCase()}`;
    const invoiceDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    page.drawText("Invoice No:", { x: margin, y, size: 9, font: helvetica, color: gray });
    page.drawText(invoiceNo, { x: margin + 65, y, size: 9, font: helveticaBold, color: navy });

    page.drawText("Date:", { x: margin + 250, y, size: 9, font: helvetica, color: gray });
    page.drawText(invoiceDate, { x: margin + 280, y, size: 9, font: helveticaBold, color: navy });

    y -= 16;
    page.drawText("Payment ID:", { x: margin, y, size: 9, font: helvetica, color: gray });
    const paymentId = typeof session.payment_intent === "string" ? session.payment_intent.slice(-12) : "N/A";
    page.drawText(paymentId, { x: margin + 65, y, size: 9, font: helveticaBold, color: navy });

    page.drawText("Status:", { x: margin + 250, y, size: 9, font: helvetica, color: gray });
    page.drawText("PAID", { x: margin + 280, y, size: 9, font: helveticaBold, color: rgb(5 / 255, 150 / 255, 105 / 255) });

    // ── Gold divider ──
    y -= 20;
    page.drawRectangle({ x: margin, y, width: contentW, height: 1.5, color: gold });

    // ── Billing info ──
    y -= 30;
    page.drawText("Billed To", { x: margin, y, size: 10, font: helveticaBold, color: navy });
    page.drawText("From", { x: margin + 260, y, size: 10, font: helveticaBold, color: navy });

    y -= 16;
    const travelerName = meta.travelerName || session.customer_details?.name || "Guest";
    const travelerEmail = meta.travelerEmail || session.customer_details?.email || "";
    const nationality = meta.nationality || "";

    page.drawText(travelerName, { x: margin, y, size: 9, font: helveticaBold, color: navy });
    page.drawText("Himalayan Utopia Pvt. Ltd.", { x: margin + 260, y, size: 9, font: helveticaBold, color: navy });

    y -= 14;
    page.drawText(travelerEmail, { x: margin, y, size: 9, font: helvetica, color: gray });
    page.drawText("Thamel, Kathmandu", { x: margin + 260, y, size: 9, font: helvetica, color: gray });

    y -= 14;
    if (nationality) {
      page.drawText(`Nationality: ${nationality}`, { x: margin, y, size: 9, font: helvetica, color: gray });
    }
    page.drawText("Nepal", { x: margin + 260, y, size: 9, font: helvetica, color: gray });

    y -= 14;
    const phone = meta.emergencyContact ? meta.emergencyContact.split(" - ")[0] : "";
    if (phone) {
      page.drawText(`Phone: ${phone}`, { x: margin, y, size: 9, font: helvetica, color: gray });
    }
    page.drawText("info@himalayanutopia.com", { x: margin + 260, y, size: 9, font: helvetica, color: gray });

    // ── Trek details box ──
    y -= 30;
    page.drawRectangle({ x: margin, y: y - 40, width: contentW, height: 50, color: lightBg, borderColor: rgb(226/255, 232/255, 240/255), borderWidth: 0.5 });

    y -= 6;
    const trekName = lineItems[0]?.description || meta.trekId || "Trek";
    const productName = (() => {
      const item = lineItems[0];
      if (!item) return "Trek Booking";
      if (item.price?.product && typeof item.price.product === "object" && "name" in item.price.product) {
        return (item.price.product as { name: string }).name;
      }
      return item.description || "Trek Booking";
    })();
    page.drawText(productName, { x: margin + 10, y, size: 10, font: helveticaBold, color: navy });

    y -= 15;
    const rawDate = meta.departureDate || "";
    const departureDate = rawDate
      ? new Date(rawDate).toLocaleDateString("en-US", {
          weekday: "short",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "TBD";
    const groupSize = meta.groupSize || "1";
    page.drawText(`Departure: ${departureDate}`, { x: margin + 10, y, size: 9, font: helvetica, color: gray });
    page.drawText(`Group size: ${groupSize}`, { x: margin + 250, y, size: 9, font: helvetica, color: gray });

    // ── Line items table ──
    y -= 40;

    // Table header
    page.drawRectangle({ x: margin, y: y - 4, width: contentW, height: 22, color: navy });
    page.drawText("Description", { x: margin + 10, y: y, size: 9, font: helveticaBold, color: white });
    page.drawText("Qty", { x: margin + 320, y: y, size: 9, font: helveticaBold, color: white });
    page.drawText("Amount", {
      x: W - margin - 10 - helveticaBold.widthOfTextAtSize("Amount", 9),
      y: y,
      size: 9,
      font: helveticaBold,
      color: white,
    });

    y -= 26;

    // Table rows
    for (let i = 0; i < lineItems.length; i++) {
      const item = lineItems[i];
      const name = (() => {
        if (item.price?.product && typeof item.price.product === "object" && "name" in item.price.product) {
          return (item.price.product as { name: string }).name;
        }
        return item.description || `Item ${i + 1}`;
      })();
      const qty = String(item.quantity || 1);
      const amount = `$${((item.amount_total || 0) / 100).toLocaleString()}`;

      if (i % 2 === 0) {
        page.drawRectangle({ x: margin, y: y - 6, width: contentW, height: 22, color: lightBg });
      }

      page.drawText(name.length > 50 ? name.slice(0, 50) + "..." : name, { x: margin + 10, y: y - 1, size: 9, font: helvetica, color: navy });
      page.drawText(qty, { x: margin + 325, y: y - 1, size: 9, font: helvetica, color: navy });
      page.drawText(amount, {
        x: W - margin - 10 - helvetica.widthOfTextAtSize(amount, 9),
        y: y - 1,
        size: 9,
        font: helveticaBold,
        color: navy,
      });

      y -= 22;
    }

    // ── Totals ──
    y -= 10;
    page.drawRectangle({ x: margin, y, width: contentW, height: 1, color: rgb(226/255, 232/255, 240/255) });

    y -= 22;
    const subtotal = `$${((session.amount_subtotal || 0) / 100).toLocaleString()}`;
    page.drawText("Subtotal", { x: margin + 300, y, size: 10, font: helveticaBold, color: navy });
    page.drawText(subtotal, {
      x: W - margin - 10 - helveticaBold.widthOfTextAtSize(subtotal, 10),
      y,
      size: 10,
      font: helveticaBold,
      color: navy,
    });

    y -= 28;
    page.drawRectangle({ x: margin + 280, y: y - 6, width: contentW - 280, height: 28, color: navy });
    const total = `$${((session.amount_total || 0) / 100).toLocaleString()}`;
    page.drawText("Total Paid", { x: margin + 300, y, size: 10, font: helveticaBold, color: gold });
    page.drawText(total, {
      x: W - margin - 10 - helveticaBold.widthOfTextAtSize(total, 11),
      y: y - 1,
      size: 11,
      font: helveticaBold,
      color: white,
    });

    // ── Footer ──
    y = 80;
    page.drawRectangle({ x: margin, y: y + 10, width: contentW, height: 1, color: rgb(226/255, 232/255, 240/255) });

    page.drawText("Thank you for choosing Himalayan Utopia for your adventure!", {
      x: margin,
      y: y - 8,
      size: 9,
      font: helveticaBold,
      color: navy,
    });
    page.drawText(
      "This is a computer-generated invoice and does not require a signature.",
      { x: margin, y: y - 22, size: 8, font: helvetica, color: gray }
    );
    page.drawText(
      "For queries, contact info@himalayanutopia.com | +977 1 4XXXXXX",
      { x: margin, y: y - 34, size: 8, font: helvetica, color: gray }
    );

    // Serialize
    const pdfBytes = await pdf.save();

    return new Response(Buffer.from(pdfBytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="HimalayanUtopia-Invoice-${invoiceNo}.pdf"`,
      },
    });
  } catch (error) {
    console.error("Error generating invoice:", error);
    return Response.json(
      { error: "Failed to generate invoice" },
      { status: 500 }
    );
  }
}
