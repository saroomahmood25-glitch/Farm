import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const PORT = 3000;

// Initialize Gemini client (server-side only)
// Uses GoogleGenAI as specified in the gemini-api skill instructions.
let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("GEMINI_API_KEY is not defined in the environment. AI features will fallback to rule-based mock responses.");
  }
} catch (err) {
  console.error("Error initializing GoogleGenAI client:", err);
}

async function startServer() {
  const app = express();

  // Parse JSON payloads with a generous limit to support base64 imagery uploads
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ limit: "15mb", extended: true }));

  // --- API ROUTE 1: Diagnose Crop Sickness (Smart Care) ---
  app.post("/api/diagnose", async (req, res) => {
    const { imageBase64, cropType, lang } = req.body; // lang = 'EN' or 'TH'

    // Fallback dictionary for mock response when no API key is provided
    const fallbacks = {
      EN: {
        diagnosis: `Identified potential Leaf Spot / Nutrient Deficiency on ${cropType || "crop"}.`,
        treatment: "1. Isolate infected plants and prune damaged leaves.\n2. Apply organic copper-based fungicide or potassium fertilizer.\n3. Increase soil aeration and reduce overhead watering.",
        prevention: "1. Space plants properly for ventilation.\n2. Use disease-resistant cultivars.\n3. Implement crop rotation cycles.",
        mitigation: "1. Feed mild spoiled crops to local biowaste processors.\n2. Upcycle non-marketable items into organic compost.\n3. Contact Yala local cooperative for immediate wholesale juice processing."
      },
      TH: {
        diagnosis: `พบร่องรอย โรคใบจุด หรือการขาดสารอาหารใน ${cropType || "พืชผล"}`,
        treatment: "1. แยกพืชที่ติดเชื้อและตัดแต่งกิ่งใบที่เสียหาย\n2. ใช้ยากำจัดเชื้อราสูตรคอปเปอร์อินทรีย์หรือใส่ปุ๋ยโพแทสเซียม\n3. เพิ่มการถ่ายเทอากาศในดินและลดการรดน้ำจากด้านบน",
        prevention: "1. เว้นระยะห่างพืชอย่างเหมาะสมเพื่อให้ลมผ่านได้\n2. ใช้สายพันธุ์ที่ต้านทานโรค\n3. จัดวงจรการหมุนเวียนพืชผล",
        mitigation: "1. ส่งพืชผลที่เริ่มเสียหายเล็กน้อยไปยังโรงงานแปรรูปขยะชีวภาพ\n2. นำผลผลิตที่ขายไม่ได้เข้าถังทำปุ๋ยหมักอินทรีย์\n3. ติดต่อสหกรณ์จังหวัดยะลาเพื่อแปรรูปเป็นน้ำผลไม้ทันที"
      }
    };

    const activeFallback = lang === "TH" ? fallbacks.TH : fallbacks.EN;

    if (!ai) {
      // Return beautiful structured guidelines with mock logic
      return res.json({
        success: true,
        aiUsed: false,
        data: activeFallback
      });
    }

    try {
      let prompt = "";
      let contents: any[] = [];

      if (lang === "TH") {
        prompt = `คุณคือ AgriPulse AI ผู้เชี่ยวชาญด้านการเกษตรยั่งยืนจังหวัดยะลา (Yala Thailand).
กรุณาวิเคราะห์ภาพหรือข้อมูลพืช: "${cropType || "ไม่ระบุประเภท"}"
ค้นหาโรคพืช การขาดสารอาหาร หรือแมลงศัตรูพืช
จากนั้นให้ผลลัพธ์เป็น JSON ในรูปแบบนี้เท่านั้น:
{
  "diagnosis": "คำอธิบายภาพและอาการที่ตรวจพบอย่างละเอียดสั้นๆ",
  "treatment": "ขั้นตอนการรักษาเร่งด่วน (Immediate Treatment) เป็นข้อๆ",
  "prevention": "ขั้นตอนการป้องกันระยะยาว (Long-term Prevention) เป็นข้อๆ",
  "mitigation": "ขั้นตอนการจัดการขยะลดการสูญเสียพืชผลที่ติดโรค (Waste Mitigation) เป็นข้อๆ"
}
* ห้ามเขียนตัวสะกดไทยผิดหรือภาษาเวิ่นเว้อกระสับกระส่าย`;
      } else {
        prompt = `You are AgriPulse AI, the definitive sustainable agriculture specialist in Yala, Thailand.
Analyze the provided crop image/text: "${cropType || "unknown crop type"}".
Identify any visible pest damage, crop blight, or nutrient deficiencies.
Respond strictly in JSON with the following schema:
{
  "diagnosis": "Short dynamic summary of physical symptoms and suspected cause.",
  "treatment": "Emergency 3-step actionable steps for immediate treatment.",
  "prevention": "Actions for long-term organic prevention.",
  "mitigation": "Waste mitigation steps to upcycle or salvage affected produce safely."
}`;
      }

      // If an image is provided
      if (imageBase64) {
        contents.push({
          inlineData: {
            mimeType: "image/jpeg",
            data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
          }
        });
      }
      contents.push({ text: prompt });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: imageBase64 ? { parts: contents } : contents[0].text,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diagnosis: { type: Type.STRING },
              treatment: { type: Type.STRING },
              prevention: { type: Type.STRING },
              mitigation: { type: Type.STRING }
            },
            required: ["diagnosis", "treatment", "prevention", "mitigation"]
          }
        }
      });

      const resultText = response.text || "";
      const parsedData = JSON.parse(resultText);

      return res.json({
        success: true,
        aiUsed: true,
        data: parsedData
      });
    } catch (err: any) {
      console.error("Gemini diagnosis failed, using fallback rule engine:", err);
      return res.json({
        success: true,
        aiUsed: false,
        error: err.message,
        data: activeFallback
      });
    }
  });

  // --- API ROUTE 2: Surplus Optimization & Dynamic Pricing Advisors ---
  app.post("/api/surplus-advise", async (req, res) => {
    const { cropName, quantityKg, grade, reason, lang } = req.body;

    const fallbackResponse = {
      EN: {
        options: [
          {
            title: "Dynamic Discount Price Outlet",
            badge: "Immediate Sale",
            description: `We recommend listing this Grade ${grade || "B"} ${cropName || "produce"} at ฿25/kg (15% discount) to attract fruit exporters in Bangkok who need urgent dispatch. Sell-out expected in 4 hours.`,
            action: "List as Flash Deal"
          },
          {
            title: "Yala Cold-Storage Cooperative Partnership",
            badge: "Waste Avoidance",
            description: "Store up to 2,000kg at the Bannang Sata preservation facility for ฿1.5/kg per month. Extends freshness by 21 days for price recovery.",
            action: "Reserve Storage Slot"
          },
          {
            title: "Agicult Upcycling (Puree / Fertilizer Factory)",
            badge: "Value-add Upcycling",
            description: "Upcycle rain-soaked surplus directly with our local Yala Puree plant for processing into long-shelf-life jam & frozen nectar.",
            action: "Contact Bio-Prcessor"
          }
        ],
        summary: `Due to ${reason || "weather changes"}, we identified active demand from 3 buyers for Grade ${grade || "B"} fruit. Action prevents over-ripening.`
      },
      TH: {
        options: [
          {
            title: "ช่องทางขายลดราคาแบบไดนามิก (Flash Sale)",
            badge: "ขายออกทันที",
            description: `แนะนำให้ลงประกาศ ${cropName || "ผลผลิต"} เกรด ${grade || "B"} ในราคา ฿25/กก. (ส่วนลด 15%) เพื่อดึงดูดผู้ส่งออกผลไม้ในกรุงเทพฯ ที่ต้องการของด่วน คาดว่าจะปิดการขายได้ภายใน 4 ชั่วโมง`,
            action: "ลงขายแบบ Flash Deal"
          },
          {
            title: "สหกรณ์ห้องเย็นยะลาเพื่อการถนอมอาหาร",
            badge: "ป้องกันผลผลิตเน่าเสีย",
            description: "จัดเก็บผลผลิตสูงสุด 2,000 กิโลกรัม ที่ห้องจัดเก็บอำเภอบันนังสตา ค่าบริการ ฿1.5/กก. ต่อเดือน สามารถยืดอายุความสดได้อีก 21 วันเพื่อให้รอราคาฟื้นตัว",
            action: "จองพื้นที่ห้องเย็น"
          },
          {
            title: "โรงงานแปรรูปผลไม้กวน/แยมยะลา",
            badge: "เพิ่มมูลค่าอาหารแปรรูป",
            description: "ส่งเข้ากระบวนการแปรรูปกับกลุ่มแม่บ้านบันนังสตาเพื่อทำน้ำผลไม้แช่แข็งหรือผลไม้กวน ซึ่งเก็บรักษาได้ยาวนานกว่า 1 ปี",
            action: "ส่งคำเสนอแปรรูป"
          }
        ],
        summary: `อันเนื่องมาจาก ${reason || "การเปลี่ยนแปลงของสภาพอากาศ"} เราพบความต้องการเร่งด่วนจากผู้ซื้อ 3 รายสำหรับผลเกรด ${grade || "B"} เพื่อเลี่ยงความเสียเปล่าโดยสิ้นเชิง`
      }
    };

    const requestedLang = lang === "TH" ? "TH" : "EN";

    if (!ai) {
      return res.json({
        success: true,
        aiUsed: false,
        data: fallbackResponse[requestedLang]
      });
    }

    try {
      const isThai = requestedLang === "TH";
      const prompt = `You are AgriPulse AI. Suggest 3 sustainable waste-mitigation pathways for a farmer in Yala, Thailand with surplus crops.
Details: crop type "${cropName}", quantity "${quantityKg} kg", grade "${grade}", surplus cause "${reason}".
Respond strictly in JSON using this schema:
{
  "options": [
    {
      "title": "Title in ${isThai ? "Thai" : "English"}",
      "badge": "Short badge e.g. Sell Fast, Cold Storage, Processing in ${isThai ? "Thai" : "English"}",
      "description": "Explanations of exactly what the farmer should do, localized to Yala, with custom numbers and direct instructions in ${isThai ? "Thai" : "English"}",
      "action": "Action button text in ${isThai ? "Thai" : "English"}"
    }
  ],
  "summary": "Cohesive dynamic summary in ${isThai ? "Thai" : "English"} of how these choices save waste."
}
Keep recommendations highly realistic, mentioning Yala cooperatives, Bannang Sata, or central processing agencies. Maintain maximum length strictly.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              options: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    badge: { type: Type.STRING },
                    description: { type: Type.STRING },
                    action: { type: Type.STRING }
                  },
                  required: ["title", "badge", "description", "action"]
                }
              },
              summary: { type: Type.STRING }
            },
            required: ["options", "summary"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        aiUsed: true,
        data: parsed
      });
    } catch (err: any) {
      console.error("Gemini surplus advice failed, using fallback:", err);
      return res.json({
        success: true,
        aiUsed: false,
        error: err.message,
        data: fallbackResponse[requestedLang]
      });
    }
  });

  // --- API ROUTE 3: Contract Negotiator Chat / AI Advisor ---
  app.post("/api/negotiate-advisor", async (req, res) => {
    const { messages, lang, contextRole } = req.body;

    const systemInstruction = `You are "AgriPulse Engine AI", the premier high-integrity sustainable agriculture engine in Yala, Thailand.
Your mission is to eliminate agricultural waste and crop loss by connecting farmers and buyers responsibly.
Core Logic constraints:
1. Identify yourself proudly as AgriPulse.
2. Maintain language protocol: strictly respond in ${lang === "TH" ? "fluent Thai" : "fluent English"}.
3. Adopt the appropriate Tone of Communication dynamically based on contextRole:
   - For Farmers: simple, highly supportive, encouraging, focusing on yield optimization and waste mitigation.
   - For Buyers: professional, concise, data-driven, highlighting supply chain traceability, reliability, and market trends.
Keep responses to 1-2 small paragraphs max. Highlight the Trust Score as the key benchmark for reliability. Include ideas for avoiding post-harvest waste.`;

    if (!ai) {
      const defaultResp = lang === "TH" 
        ? "สวัสดีครับ แอป AgriPulse ยินดีให้บริการครับ! ในยามที่ไม่มีตัวเชื่อมต่อ AI หลัก ผมยังคงช่วยสรุปสัญญากลุ่มสหกรณ์ยะลา และแนะนำราคาซื้อขายผลไม้ได้อย่างรอบครอบ ขอเสนอให้ตั้งราคาที่เหมาะสมและส่งมอบอย่างตรงเวลาเพื่อยกระดับแต้มความน่าเชื่อถือ (Trust Score) ของท่านให้สูงอยู่เสมอครับ"
        : "Hello! I am AgriPulse Engine. While in backup mode, I can still assist with contract configurations. Prioritize timely deliveries and transparent quality documentation to keep your crop Trust Score high!";
      return res.json({
        success: true,
        aiUsed: false,
        text: defaultResp
      });
    }

    try {
      const formattedContents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content || m.text || "" }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      return res.json({
        success: true,
        aiUsed: true,
        text: response.text
      });
    } catch (err: any) {
      console.error("Negotiate chat failed, fallback used:", err);
      return res.json({
        success: true,
        aiUsed: false,
        error: err.message,
        text: lang === "TH" 
          ? "ขออภัยครับ ระบบส่งสัญญาณขัดข้องเล็กน้อย แต่องค์กร AgriPulse แนะนำให้ดูแลผลผลิตเพื่อเลี่ยงความชื้นสะสมสะสางของเสียได้อย่างเป็นขั้นเป็นตอน!"
          : "AgriPulse engine recovered. Please proceed with setting up transparent trade terms to verify transactions."
      });
    }
  });

  // Serve static assets in production or mount dev middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[AgriPulse AI Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
