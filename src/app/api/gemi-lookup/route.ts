import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const GEMI_API_KEY = process.env.GEMI_API_KEY || "1QV0mFBoWsaprgiphMaBKEANZL0tRCc5";
const GEMI_API_BASE = "https://opendata-api.businessportal.gr/api/opendata/v1";

interface YmsExtractedInfo {
  representativeName?: string;
  representativeFatherName?: string;
  representativeAfm?: string;
  found: boolean;
  documentUrl?: string;
}

async function extractFromYmsDocument(arGemi: string): Promise<YmsExtractedInfo | null> {
  try {
    const docsUrl = `${GEMI_API_BASE}/companies/${arGemi}/documents`;
    const res = await fetch(docsUrl, {
      headers: {
        api_key: GEMI_API_KEY,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) return null;
    const docsData = await res.json();

    // Look in publication or decision for YMS announcement certificate
    const allDocs: any[] = [
      ...(Array.isArray(docsData.publication) ? docsData.publication : []),
      ...(Array.isArray(docsData.decision) ? docsData.decision : []),
    ];

    // Priority 1: eyms announcement certificate
    let targetDoc = allDocs.find((d: any) => 
      d.url && (d.url.includes("announcement-certificate") || d.url.includes("eyms.businessportal.gr"))
    );

    // Priority 2: any announcement or publication
    if (!targetDoc) {
      targetDoc = allDocs.find((d: any) => d.url && d.url.includes("announcement"));
    }

    // Priority 3: any available print document
    if (!targetDoc && allDocs.length > 0 && allDocs[0]?.url) {
      targetDoc = allDocs[0];
    }

    if (!targetDoc || !targetDoc.url) return null;

    const pdfUrl = targetDoc.url;
    const pdfRes = await fetch(pdfUrl, {
      signal: AbortSignal.timeout(8000),
    });
    if (!pdfRes.ok) return null;

    const arrayBuffer = await pdfRes.arrayBuffer();

    // Dynamically import unpdf (safe for Vercel Serverless / Node.js)
    const { extractText } = await import("unpdf");
    const { text } = await extractText(arrayBuffer);
    const fullText = Array.isArray(text) ? text.join("\n") : String(text || "");

    if (!fullText) return null;

    let repName = "";
    let repFather = "";
    let repAfm = "";

    // 1. Check in 'Άρθρο 7' (Τρόπος διαχείρισης – ορισμός διαχειριστών) or management clause
    const art7Match = fullText.match(/Άρθρο\s+7[\s\S]*?(?:Άρθρο\s+8|$)/i);
    const searchScope = art7Match ? art7Match[0] : fullText;

    // Pattern in YMS: "ο/η ΒΑΣΙΛΕΙΟΣ ΛΥΡΟΥΔΗΣ, όνομα πατρός ΧΡΗΣΤΟΣ και Α.Φ.Μ. 050480299, εκπροσωπεί και δεσμεύει..."
    const managerPattern = /(?:ο\/η|Ο\/Η)\s+([Α-ΩΆΈΉΊΌΎΏa-zA-Z\s]+?),\s*όνομα\s+πατρός\s+([Α-ΩΆΈΉΊΌΎΏa-zA-Z]+)(?:\s+και)?\s+Α\.?Φ\.?Μ\.?:?\s*(\d{9})/i;
    const mMatch = searchScope.match(managerPattern) || fullText.match(managerPattern);

    if (mMatch) {
      repName = mMatch[1].trim();
      repFather = mMatch[2].trim();
      repAfm = mMatch[3].trim();
    } else {
      // Fallback A: Father's Name pattern: "όνομα πατρός ΧΡΗΣΤΟΣ"
      const fMatch = fullText.match(/όνομα\s+πατρός\s+([Α-ΩΆΈΉΊΌΎΏa-zA-Z]+)/i);
      if (fMatch) repFather = fMatch[1].trim();

      // Fallback B: Manager's AFM pattern
      const afmMatch = fullText.match(/(?:όνομα\s+πατρός\s+[^\n,]+?|εκπροσώπου\s+σύστασης\s+[^\(]+\()Α\.?Φ\.?Μ\.?:?\s*(\d{9})/i) ||
                       fullText.match(/(?:διαχειριστ[^\n]+?|εκπροσώπ[^\n]+?)Α\.?Φ\.?Μ\.?:?\s*(\d{9})/i);
      if (afmMatch) repAfm = afmMatch[1].trim();

      // Fallback C: Representative Name pattern
      const nameMatch = fullText.match(/(?:ο\/η|Ο\/Η)\s+([Α-ΩΆΈΉΊΌΎΏ\s]{3,35}),\s*όνομα\s+πατρός/i) ||
                        fullText.match(/εκπροσώπου\s+σύστασης\s+([Α-ΩΆΈΉΊΌΎΏ\s]{3,35})\s*\(/i);
      if (nameMatch) repName = nameMatch[1].trim();
    }

    if (repAfm || repFather || repName) {
      return {
        representativeName: repName || undefined,
        representativeFatherName: repFather || undefined,
        representativeAfm: repAfm || undefined,
        found: true,
        documentUrl: pdfUrl,
      };
    }

    return null;
  } catch (err) {
    console.error("Error reading YMS PDF document from GEMI (non-fatal):", err);
    return null;
  }
}

function parseGemiCompany(co: any) {
  let repName = "";
  let repFather = "";
  let repTitle = "τον μοναδικό εταίρο και διαχειριστή αυτής";

  if (co.persons && co.persons.length > 0) {
    const manager = co.persons.find((p: any) => 
      p.role && (p.role.includes("Διαχειριστ") || p.role.includes("Εκπρόσωπ") || p.role.includes("Εταίρ"))
    ) || co.persons[0];

    if (manager.role) {
      const lower = manager.role.toLowerCase();
      repTitle = lower.startsWith("τον") || lower.startsWith("την") 
        ? manager.role 
        : `τον ${lower} αυτής`;
    }

    if (manager.personName) {
      const raw = manager.personName.trim().replace(/\s+/g, " ");
      const parts = raw.split(" ");
      if (parts.length >= 3) {
        repFather = parts[parts.length - 1];
        const nameParts = parts.slice(0, parts.length - 1);
        repName = nameParts.join(" ");
      } else if (parts.length === 2) {
        repName = parts.join(" ");
      } else {
        repName = raw;
      }
    }
  }

  const street = co.street || co.address || co.road || "";
  const streetNo = co.streetNumber || co.streetNo || co.num || "";
  const tk = co.postalCode || co.zipCode || co.tk || "";
  const city = co.city || co.municipality || "Αθήνα";

  let fullAddress = "";
  if (street) {
    fullAddress += street;
    if (streetNo) fullAddress += ` ${streetNo}`;
    if (city) fullAddress += ` - ${city}`;
    if (tk) fullAddress += ` ${tk}`;
  } else if (city) {
    fullAddress = tk ? `${city} ${tk}` : city;
  }

  function detectIndustryFromGemi(companyObj: any): string {
    const acts = companyObj.activities || [];
    const kad_codes: string[] = [];
    for (const a of acts) {
      const aid = String(a?.activity?.id || a?.id || "");
      const clean = aid.replace(/[^0-9]/g, "");
      if (clean) kad_codes.push(clean);
    }
    const name = (companyObj.coNameEl || (companyObj.coTitlesEl && companyObj.coTitlesEl[0]) || "").toUpperCase();

    if (kad_codes.some((k: string) => k.startsWith("6920")) || name.includes("ΛΟΓΙΣΤ") || name.includes("ΦΟΡΟΤΕΧΝ")) {
      return "accounting";
    }
    if (kad_codes.some((k: string) => k.startsWith("7430")) || name.includes("ΜΕΤΑΦΡΑΣ") || name.includes("LOCALIZATION")) {
      return "translation";
    }
    if (kad_codes.some((k: string) => k.startsWith("68")) || name.includes("PROPERTIES") || name.includes("ΑΚΙΝΗΤ")) {
      return "real_estate";
    }
    if (kad_codes.some((k: string) => k.startsWith("41") || k.startsWith("42") || k.startsWith("43")) || name.includes("CONSTRUCTION") || name.includes("ΚΑΤΑΣΚΕΥ")) {
      return "construction";
    }
    if (kad_codes.some((k: string) => k.startsWith("01") || k.startsWith("113")) || name.includes("ΦΑΡΜΑ") || name.includes("ΑΓΡΟΤ")) {
      return "agriculture";
    }
    if (kad_codes.some((k: string) => k.startsWith("55") || k.startsWith("79") || k.startsWith("7711")) || name.includes("ΤΟΥΡΙΣΤ") || name.includes("TRAVEL") || name.includes("HOTEL")) {
      return "tourism";
    }
    if (kad_codes.some((k: string) => k.startsWith("7020")) || name.includes("CONSULT") || name.includes("ΣΥΜΒΟΥΛ")) {
      return "consulting";
    }
    if (kad_codes.some((k: string) => k.startsWith("62") || k.startsWith("63") || k.startsWith("4791")) || name.includes("TECH") || name.includes("NET") || name.includes("COMMERCE")) {
      return "tech_it";
    }
    return "services";
  }

  return {
    companyName: co.coNameEl || co.coNamesEn?.[0] || "",
    tradeName: (co.coTitlesEl && co.coTitlesEl[0]) || (co.coTitlesEn && co.coTitlesEn[0]) || co.coNameEl || "",
    gemiNo: co.arGemi || "",
    clientAfm: co.afm || "",
    representativeAfm: "",
    city: city,
    address: fullAddress || city,
    fullAddress: fullAddress || city,
    representativeName: repName,
    representativeFatherName: repFather,
    representativeTitle: repTitle,
    detectedIndustry: detectIndustryFromGemi(co),
    websiteUrl: typeof co.url === "string" ? co.url.trim() : "",
    isActive: typeof co.isActive === "boolean" ? co.isActive : true,
    legalType: co.legalType?.desc || co.legalType || "",
    incorporationDate: co.dateStart || co.incorporationDate || "",
    ymsFound: false,
    ymsDocumentUrl: ""
  };
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const query = (searchParams.get("query") || searchParams.get("q") || "").trim();

  if (!query) {
    return NextResponse.json({ error: "Παρακαλώ εισάγετε ΑΦΜ ή Αριθμό Γ.Ε.ΜΗ." }, { status: 400 });
  }

  const cleanDigits = query.replace(/[^0-9]/g, "");

  // --- DEMO INTERCEPT FOR YOUTUBE ---
  if (cleanDigits === "800465738") {
    return NextResponse.json({
      success: true,
      company: {
        companyName: "SGK Software Development Ι.Κ.Ε.",
        tradeName: "SGK Software Development",
        gemiNo: "123456789101",
        city: "Αθήνα",
        fullAddress: "Μεταμόρφωση 14452",
        clientAfm: "800465738",
        representativeName: "ΣΠΥΡΙΔΩΝ ΤΣΑΒΟΣ",
        representativeFatherName: "ΧΡΗΣΤΟΣ",
        representativeTitle: "τον μοναδικό εταίρο και διαχειριστή αυτής",
        representativeAfm: "131398972",
        websiteUrl: "https://www.sgk.gr",
        isActive: true,
        legalType: "Ι.Κ.Ε.",
        ymsFound: true
      }
    });
  }
  // ----------------------------------

  try {
    let url = "";

    // 1. If 9 digits -> likely AFM
    if (cleanDigits.length === 9) {
      url = `${GEMI_API_BASE}/companies?afm=${cleanDigits}`;
    } else if (cleanDigits.length >= 10) {
      // 2. If 10+ digits -> likely GEMI number
      url = `${GEMI_API_BASE}/companies?arGemi=${cleanDigits}`;
    } else {
      // 3. Otherwise try searching by GEMI or Name
      url = `${GEMI_API_BASE}/companies?arGemi=${encodeURIComponent(query)}`;
    }

    let res = await fetch(url, {
      headers: {
        api_key: GEMI_API_KEY,
        Accept: "application/json",
      },
    });

    let data: any = null;
    if (res.ok) {
      data = await res.json();
    }

    // Fallback: If no results found, try the other parameter
    if (!data || !data.searchResults || data.searchResults.length === 0) {
      if (cleanDigits.length === 9) {
        // Try GEMI with same digits
        const fallbackUrl = `${GEMI_API_BASE}/companies?arGemi=${cleanDigits}`;
        const fallbackRes = await fetch(fallbackUrl, {
          headers: { api_key: GEMI_API_KEY, Accept: "application/json" },
        });
        if (fallbackRes.ok) {
          data = await fallbackRes.json();
        }
      } else {
        // Try AFM with same digits
        const fallbackUrl = `${GEMI_API_BASE}/companies?afm=${cleanDigits}`;
        const fallbackRes = await fetch(fallbackUrl, {
          headers: { api_key: GEMI_API_KEY, Accept: "application/json" },
        });
        if (fallbackRes.ok) {
          data = await fallbackRes.json();
        }
      }
    }

    if (!data || !data.searchResults || data.searchResults.length === 0) {
      return NextResponse.json({ 
        success: false, 
        error: "Δεν βρέθηκε επιχείρηση στο Γ.Ε.ΜΗ. με αυτά τα στοιχεία." 
      }, { status: 404 });
    }

    const company = parseGemiCompany(data.searchResults[0]);

    // Automatically inspect GEMI documents for YMS announcement certificate (skip if quick=true for instant live chat response)
    const isQuick = searchParams.get("quick") === "true" || searchParams.get("fast") === "true";
    if (!isQuick && company.gemiNo) {
      try {
        const ymsData = await extractFromYmsDocument(company.gemiNo);
        if (ymsData) {
          if (ymsData.representativeFatherName) {
            company.representativeFatherName = ymsData.representativeFatherName;
          }
          if (ymsData.representativeAfm) {
            company.representativeAfm = ymsData.representativeAfm;
          }
          if (ymsData.representativeName) {
            company.representativeName = ymsData.representativeName;
          }
          company.ymsFound = true;
          company.ymsDocumentUrl = ymsData.documentUrl || "";
        }
      } catch (err) {
        console.error("YMS document lookup error:", err);
      }
    }

    return NextResponse.json({ success: true, company });

  } catch (error: any) {
    console.error("GEMI API Error:", error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || "Σφάλμα κατά την επικοινωνία με το API του Γ.Ε.ΜΗ." 
    }, { status: 500 });
  }
}
