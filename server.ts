import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Express
const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Google GenAI (lazy and safe initialization)
let aiClient: GoogleGenAI | null = null;
const getAiClient = (): GoogleGenAI | null => {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
        console.log("Gemini AI Client successfully initialized server-side.");
      } catch (error) {
        console.error("Failed to initialize Gemini AI client:", error);
      }
    } else {
      console.warn("GEMINI_API_KEY is missing or using placeholder. Running with template fallback mode.");
    }
  }
  return aiClient;
};

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: AI Generation for Asset Poster & Marketing Materials
app.post("/api/ai/generate-marketing-pitch", async (req, res) => {
  const { title, type, source, commission, currentPrice, evalPrice, area, region, brokerName } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Missing asset title" });
  }

  const client = getAiClient();
  const prompt = `
    你是一个房产与不良资产处置领域的资深专家，正在为经纪人（姓名：${brokerName || "张经理"}）生成一款专属的资产推广海报营销文案。
    
    以下是资产基础数据：
    - 资产名称：${title}
    - 资产分类：${type || "住宅"} (${source || "受托处置"})
    - 建筑面积：${area || "暂无数据"}
    - 佣金比例：${commission || "暂无数据"}
    - 当前出价/起拍价：${currentPrice || "暂无数据"}
    - 评估价：${evalPrice || "暂无数据"}
    - 所在区域：${region || "暂无数据"}
    
    请根据以上数据，生成以下三个维度的营销内容：
    1. 【朋友圈推广文案】：需要具有极强的吸睛效果，突出性价比、投资升值空间或降价幅度，使用Emoji增强排版美感，字数在150字以内。
    2. 【资产核心卖点】：提炼3条最具杀伤力的专业卖点分析（例如从地段优势、高折扣、高佣金比例、产权清晰等方面分析）。
    3. 【私聊推荐话术】：提供一段温柔、得体、专业的直接发送给高意向客户的沟通微言，拉近距离。
    
    请使用规范的 JSON 格式返回，包含以下字段：
    - momentsText: 朋友圈文案字符串
    - highlights: 一个包含3个字符串的数组，对应3条卖点
    - chatPitch: 私聊话术字符串
    
    请确保只返回纯 JSON，不要带有 Markdown 的 \`\`\`json 标记，确保可以被 JSON.parse 成功解析。
  `;

  if (client) {
    try {
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "";
      let parsedData;
      try {
        parsedData = JSON.parse(responseText.trim());
        return res.json(parsedData);
      } catch (parseError) {
        console.error("AI returned invalid JSON, attempting raw parsing:", responseText);
        // Fallback split if JSON parsing failed
        return res.json({
          momentsText: `🔥超值资产推荐！【${title}】重磅登场！当前价仅 ${currentPrice}，相比评估价 ${evalPrice} 相当于打了极具诱惑的折扣！位于优质地段 ${region}，面积 ${area}。经纪人 ${brokerName || "张经理"} 极力推荐，手慢无！🚀`,
          highlights: [
            `性价比卓越：相比原估值 ${evalPrice} 降幅巨大，安全边际高。`,
            `区域潜力股：地处 ${region}，配套设施醇熟，未来升值潜力可期。`,
            `首选品质盘：${area} 精准契合高阶家庭或商业资产配置所需。`
          ],
          chatPitch: `您好！我是您的专属顾问 ${brokerName || "张经理"}。最近上架了一套非常稀缺的优质资产【${title}】，目前性价比处于绝对低位，佣金政策也极其优厚。这是专门为您挑选的，您看这几天方便实地带您勘察一下吗？`
        });
      }
    } catch (apiError: any) {
      console.error("Gemini API call failed, entering template generation:", apiError);
    }
  }

  // Template fallback if API key is missing or API call fails
  const mockMoments = `🔥【超级法拍/受托捡漏】${title} 重磅上架！
📍【黄金地段】位于 ${region}核心商圈
📐【绝佳空间】建筑面积达 ${area}
💰【极限捡漏】评估价 ${evalPrice}，现仅 ${currentPrice} 起拍/起售！
🎯 佣金比例高达 ${commission}，由资深经纪人 ${brokerName || "为您"} 一站式服务，买家隐私全程安全保障，佣金秒结！欢迎咨询，手慢即无！👇`;

  const mockHighlights = [
    `超高性价比：折价空间巨大，目前仅需 ${currentPrice} 即可参与，比评估价 ${evalPrice} 省下大笔资金！`,
    `核心地段加持：位于 ${region} 核心优质小区/路段，生活或商业配套极度成熟，租金回报及升值预期极其稳定。`,
    `交易全程保障：平台自营/法拍专业团队协助尽调、过户、清场，安全防范一切瑕疵，买家省心放心。`
  ];

  const mockChatPitch = `您好呀！我是 ${brokerName || "您的专属顾问"}。刚刚系统上线了一套高品质资产：${title}，评估价 ${evalPrice}，现在只需要 ${currentPrice}，这个差价空间在今年非常罕见。这套特别符合您的投资意向，我已经替您先行做过了初步尽调，产权清晰。如果您感兴趣，我马上把详细的研究报告发给您看看？`;

  return res.json({
    momentsText: mockMoments,
    highlights: mockHighlights,
    chatPitch: mockChatPitch
  });
});

// Setup Vite and Server running
async function start() {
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
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

start();
