// TrendPulse Channel Strategist Engine
// Serverless Knowledge Base & RAG Pipeline on Cloudflare Edge

export const INITIAL_KNOWLEDGE_DOCS = [
  // --- NHÓM 1: CÔNG CỤ TRENDPULSE & CHIẾN LƯỢC KÊNH ---
  {
    id: "prod-trending-vph",
    category: "STRATEGY",
    title: "Định nghĩa Video Trending và Cách Bắt Xu Hướng",
    content: "Video Trending (Thịnh hành) trên YouTube là các video đạt tốc độ gia tăng lượt xem đột biến theo thời gian thực (chỉ số VPH - Views Per Hour cao), tỷ lệ nhấp chuột (CTR) ấn tượng và thời lượng giữ chân người xem (Audience Retention) vượt trội trong 24-48 giờ đầu tiên. Thuật toán YouTube đánh giá video trending dựa vào gia tốc tăng trưởng lượt xem, tính thời sự và khả năng thu hút tệp khán giả rộng lớn chứ không chỉ dựa vào tổng lượt xem tích lũy của kênh lớn."
  },
  {
    id: "prod-opp-score",
    category: "METRICS",
    title: "Ý nghĩa Điểm Cơ Hội Ngách (Opportunity Score)",
    content: "Opportunity Score (Điểm Cơ Hội Ngách) của TrendPulse tính bằng trung bình hình học (Geomean) của 5 trục chính: Demand (Nhu cầu tìm kiếm), Low Supply (Độ trống thị trường), RPM Monetization (Tiềm năng kiếm tiền quảng cáo), Breakout Potential (Khả năng bùng nổ của kênh nhỏ) và Competition (Mức độ cạnh tranh). Điểm >= 75 là 'Cơ Hội Vàng (Khả thi cao)', 50-74 là 'Khả Thi Có Điều Kiện (Cần Angle mới)', và dưới 50 là 'Cạnh Tranh Khốc Liệt hoặc Nhu Cầu Hẹp'."
  },
  {
    id: "prod-outlier-vph",
    category: "METRICS",
    title: "Chỉ số Outlier Multiplier (Đột Biến View/Subs)",
    content: "Outlier Multiplier là tỷ số giữa Lượt xem video chia cho Lượng Subscribers của kênh (Views / Subs). Video có Outlier >= 3.0x từ các kênh dưới 50.000 subs chứng minh ý tưởng và tiêu đề có sức hút vượt trội thuật toán đề xuất YouTube. Kết hợp với chỉ số VPH (Views Per Hour) đo tốc độ tăng trưởng view theo giờ giúp nhà sáng tạo phát hiện các ngách nóng trước khi đối thủ nhận ra."
  },
  {
    id: "prod-winning-patterns",
    category: "STRATEGY",
    title: "6 Công Thức Tiêu Đề Thắng Cuộc",
    content: "TrendPulse tự động nhận diện 6 công thức tiêu đề: 1. How-To & Hướng Dẫn Từng Bước (Evergreen, lượng tìm kiếm dài hạn); 2. Review / So Sánh / Đánh Giá Thực Tế (High Buyer Intent, dễ gắn link Affiliate); 3. Cảnh Báo / Sai Lầm / Bí Mật Bị Giấu (CTR cao nhất do kích thích FOMO); 4. Danh Sách Top List Có Con Số Cụ Thể (dễ thu hút click); 5. Câu Hỏi Móc Nối Tò Mò (Curiosity Hook); 6. Trải Nghiệm Thực Tế & Kể Chuyện (Storytelling)."
  },
  {
    id: "prod-rpm-markets",
    category: "MONETIZATION",
    title: "Bảng RPM và Dự Báo Thu Nhập Theo Quốc Gia",
    content: "TrendPulse hỗ trợ phân tích RPM theo 8 thị trường: Việt Nam (VN: 0.8$ - 2.5$), Hoa Kỳ (US: 6.0$ - 24.0$), Vương Quốc Anh (GB: 5.5$ - 20.0$), Nhật Bản (JP: 4.5$ - 16.0$), Hàn Quốc (KR: 4.0$ - 14.0$), Đức (DE: 5.0$ - 18.0$), Úc (AU: 5.0$ - 19.0$), và Toàn Cầu (Global: 4.0$ - 15.0$). Ngách Tài chính, Công nghệ/AI, Kinh doanh có hệ số nhân RPM cao nhất (1.8x - 2.4x)."
  },
  {
    id: "prod-features-export",
    category: "TOOLS",
    title: "Xuất Báo Cáo Chiến Lược và Phân Tích Kênh",
    content: "TrendPulse cho phép xuất toàn bộ ma trận video đối thủ ra file CSV, xuất báo cáo chiến lược hoàn chỉnh định dạng Markdown (.md) gồm ma trận SWOT ngách, khoảng trống nội dung (Content Gaps) và khung giờ đăng tối ưu. Toàn bộ lịch sử tra cứu và bộ sưu tập yêu thích được lưu an toàn trên Cloudflare D1 SQLite Database."
  },

  // --- NHÓM 2: CHÍNH SÁCH YOUTUBE & BẬT KIẾM TIỀN ---
  {
    id: "policy-ypp-monetization",
    category: "POLICY",
    title: "Chính Sách Bật Kiếm Tiền YouTube Partner Program (YPP)",
    content: "Điều kiện tham gia YPP: Cần tối thiểu 1.000 người đăng ký (Subscribers) cùng với 4.000 giờ xem công khai hợp lệ trong 12 tháng qua, HOẶC 10 triệu lượt xem YouTube Shorts công khai hợp lệ trong 90 ngày. Kênh phải tuân thủ Nguyên tắc cộng đồng, Điều khoản dịch vụ và Chính sách kiếm tiền từ kênh của YouTube, đồng thời bật xác minh 2 bước và liên kết tài khoản Google AdSense đang hoạt động."
  },
  {
    id: "policy-reused-content",
    category: "POLICY",
    title: "Quy Định Về Nội Dung Tái Sử Dụng (Reused Content)",
    content: "YouTube nghiêm cấm nội dung tái sử dụng (Reused Content) — tức là nội dung của người khác được đăng lại mà không có bình luận gốc, không thêm giá trị giáo dục, phê bình hoặc phân tích mang tính biến đổi đáng kể. Nội dung tổng hợp không chỉnh sửa, text-to-speech tự động đọc lại bài báo hoặc cắt ghép clip không bản quyền sẽ bị từ chối bật kiếm tiền hoặc bị tắt kiếm tiền."
  },
  {
    id: "policy-copyright-fairuse",
    category: "POLICY",
    title: "Bản Quyền và Nguyên Tắc Sử Dụng Hợp Lý (Fair Use)",
    content: "Theo luật bản quyền và nguyên tắc Fair Use, nhà sáng tạo chỉ được phép trích dẫn một đoạn ngắn tác phẩm có bản quyền nếu phục vụ mục đích phê bình, bình luận, đưa tin tức, giảng dạy hoặc nghiên cứu. Phải có giọng đọc lồng tiếng cá nhân, phân tích riêng biệt. Hệ thống Content ID tự động quét âm thanh và hình ảnh; nhận 3 gậy bản quyền (Copyright Strikes) sẽ dẫn đến khóa kênh vĩnh viễn."
  },
  {
    id: "policy-community-guidelines",
    category: "POLICY",
    title: "Nguyên Tắc Cộng Đồng về Spam và Clickbait Lừa Đảo",
    content: "YouTube cấm tuyệt đối hành vi lừa đảo (Scam), Spam siêu dữ liệu và Clickbait sai sự thật nghiêm trọng (tiêu đề hoặc thumbnail hứa hẹn một điều nhưng nội dung video hoàn toàn không có hoặc mang tính lừa dối người xem). Vi phạm sẽ bị cảnh cáo (Warning), nhận gậy cộng đồng (Strike) và hạn chế đăng tải video từ 1 đến 2 tuần."
  }
];

// Hàm tính Cosine Similarity
export function cosineSimilarity(vecA, vecB) {
  if (!vecA || !vecB || vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// 1. Tạo Word Embedding 1024 chiều dùng BGE-M3
export async function generateBgeM3Embedding(ai, text) {
  if (!ai) return null;
  try {
    const res = await ai.run('@cf/baai/bge-m3', {
      text: [text]
    });
    if (res && res.data && res.data[0]) {
      return res.data[0];
    }
  } catch (err) {
    console.warn("BGE-M3 primary error, trying fallback:", err.message);
    try {
      const resFallback = await ai.run('@cf/baai/bge-base-en-v1.5', {
        text: [text]
      });
      if (resFallback && resFallback.data && resFallback.data[0]) {
        return resFallback.data[0];
      }
    } catch {
      // ignore
    }
  }
  return null;
}

// 2. Tra cứu Vector DB lấy Top-K Chunks
export async function searchKnowledgeChunks(env, queryVector, topK = 3) {
  if (env.VECTORIZE && queryVector) {
    try {
      const vecMatches = await env.VECTORIZE.query(queryVector, {
        topK: topK,
        returnMetadata: 'all'
      });
      if (vecMatches && vecMatches.matches && vecMatches.matches.length > 0) {
        const ids = vecMatches.matches.map(m => m.id);
        const placeholders = ids.map(() => '?').join(',');
        const { results } = await env.DB.prepare(
          `SELECT id, category, title, content FROM knowledge_chunks WHERE id IN (${placeholders})`
        ).bind(...ids).all();

        return results.map(row => {
          const match = vecMatches.matches.find(m => m.id === row.id);
          return {
            ...row,
            score: match ? match.score : 0
          };
        }).sort((a, b) => b.score - a.score);
      }
    } catch (vecErr) {
      console.warn("Vectorize search error:", vecErr.message);
    }
  }

  // Fallback: Cosine Search trực tiếp từ D1
  if (env.DB) {
    try {
      const { results } = await env.DB.prepare(
        "SELECT id, category, title, content, vector_json FROM knowledge_chunks"
      ).all();

      if (results && results.length > 0) {
        if (!queryVector) return results.slice(0, topK);

        const scored = results.map(item => {
          let vec = null;
          try {
            if (item.vector_json) vec = JSON.parse(item.vector_json);
          } catch {
            vec = null;
          }
          const score = vec ? cosineSimilarity(queryVector, vec) : 0;
          return {
            id: item.id,
            category: item.category,
            title: item.title,
            content: item.content,
            score
          };
        });

        scored.sort((a, b) => b.score - a.score);
        return scored.slice(0, topK);
      }
    } catch {
      // ignore
    }
  }

  return INITIAL_KNOWLEDGE_DOCS.slice(0, topK);
}

// 3. Khởi tạo / Seeding dữ liệu vào D1 & Vectorize
export async function seedKnowledgeBase(env) {
  if (!env.DB) return { count: 0, error: "D1 database not bound." };
  
  let inserted = 0;
  for (const doc of INITIAL_KNOWLEDGE_DOCS) {
    let vector = null;
    if (env.AI) {
      try {
        vector = await generateBgeM3Embedding(env.AI, `${doc.title}\n${doc.content}`);
      } catch (e) {
        console.warn("Seed embedding skip for", doc.id, e.message);
      }
    }

    await env.DB.prepare(`
      INSERT OR REPLACE INTO knowledge_chunks (id, category, title, content, vector_json, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).bind(
      doc.id,
      doc.category,
      doc.title,
      doc.content,
      vector ? JSON.stringify(vector) : null,
      Date.now()
    ).run();

    if (env.VECTORIZE && vector && Array.isArray(vector)) {
      try {
        await env.VECTORIZE.upsert([
          {
            id: doc.id,
            values: vector,
            metadata: { category: doc.category, title: doc.title }
          }
        ]);
      } catch (vErr) {
        console.warn("Vectorize upsert warning:", vErr.message);
      }
    }
    inserted++;
  }

  return { success: true, count: inserted };
}

// 4. Cố Vấn Kênh - Sinh Phản Hồi Tự Nhiên & Chuyên Nghiệp
export async function runGemmaRAG(env, userQuery, retrievedChunks, currentNicheContext) {
  const contextString = retrievedChunks.map((c, i) => 
    `[Tài Liệu ${i + 1}] (${c.title}):\n${c.content}`
  ).join("\n\n");

  let nicheString = "";
  if (currentNicheContext && currentNicheContext.keyword) {
    nicheString = `[Ngách đang phân tích]: "${currentNicheContext.keyword}" (${currentNicheContext.regionCode || 'VN'}), Điểm tiềm năng: ${currentNicheContext.score || 'N/A'}/100, RPM: ${currentNicheContext.rpmEstimate || 'N/A'}\n`;
  }

  // System instruction ngắn gọn, tự nhiên, không in lặp câu hỏi
  const prompt = `<|begin_of_text|><|start_header_id|>system<|end_header_id|>
Bạn là Cố Vấn Chiến Lược Kênh YouTube của nền tảng TrendPulse.
Nhiệm vụ:
- Tư vấn thực chiến, tự nhiên, thân thiện và mạch lạc cho nhà sáng tạo nội dung YouTube.
- Giải thích chuẩn xác chính sách YouTube (YPP, bản quyền, nội dung tái sử dụng, nguyên tắc cộng đồng) và các chỉ số ngách (Opportunity Score, Outlier Multiplier, VPH, RPM).
- TUYỆT ĐỐI KHÔNG lặp lại câu hỏi của người dùng, không in ra các dòng tiêu đề mẫu như "[CÂU HỎI]", "CÂU HỎI CỦA NGƯỜI DÙNG", "Trả lời:". Hãy đi thẳng vào nội dung giải đáp bằng tiếng Việt với gạch đầu dòng rõ ràng.

Tài liệu tham khảo:
${contextString}
${nicheString}<|eot_id|><|start_header_id|>user<|end_header_id|>
${userQuery}<|eot_id|><|start_header_id|>assistant<|end_header_id|>
`;

  // Hàm làm sạch output phòng trường hợp model echo lại prompt
  const cleanResponse = (raw) => {
    if (!raw) return "";
    return raw
      .replace(/^(CÂU HỎI CỦA NGƯỜI DÙNG:?|TRẢ LỜI:?|\[TÀI LIỆU.*?\]|\*\*CÂU HỎI.*?\*\*|\*\*Trả lời:\*\*)/gim, '')
      .replace(/<\|eot_id\|>|<\|end_of_text\|>/g, '')
      .trim();
  };

  if (env.AI) {
    // 1. Thử Llama 3.2 3B Instruct (Rất thông minh, đàm thoại tự nhiên, không bị vấp)
    try {
      const res = await env.AI.run('@cf/meta/llama-3.2-3b-instruct', {
        prompt: prompt,
        max_tokens: 1024,
        temperature: 0.3
      });
      if (res && res.response) {
        return {
          reply: cleanResponse(res.response),
          sources: retrievedChunks.map(c => ({ title: c.title, category: c.category }))
        };
      }
    } catch (e1) {
      console.warn("Llama 3.2 error, trying Gemma LoRA:", e1.message);
    }

    // 2. Thử Google Gemma 7B LoRA
    try {
      const gemmaRes = await env.AI.run('@cf/google/gemma-7b-it-lora', {
        prompt: `Bạn là Cố Vấn YouTube TrendPulse. Hãy trả lời câu hỏi sau bằng tiếng Việt thật tự nhiên và hữu ích (không lặp lại câu hỏi):\n\nTài liệu:\n${contextString}\n\nCâu hỏi: ${userQuery}\n\nTrả lời:`,
        max_tokens: 1024,
        temperature: 0.3
      });
      if (gemmaRes && gemmaRes.response) {
        return {
          reply: cleanResponse(gemmaRes.response),
          sources: retrievedChunks.map(c => ({ title: c.title, category: c.category }))
        };
      }
    } catch (e2) {
      console.warn("Gemma LoRA error:", e2.message);
    }
  }

  // Fallback thông minh nếu AI bận: Trả lời tự nhiên, thân thiện
  const qLower = userQuery.toLowerCase();
  let fallbackReply = "";

  if (qLower.includes("trending") || qLower.includes("thịnh hành") || qLower.includes("xu hướng")) {
    fallbackReply = `**Video Trending (Thịnh Hành) trên YouTube** là các video đạt tốc độ gia tăng lượt xem đột biến theo thời gian thực (chỉ số VPH cao), tỷ lệ nhấp chuột (CTR) ấn tượng và thời lượng giữ chân người xem vượt trội trong 24-48 giờ đầu tiên.

Để nhận biết và bắt kịp video xu hướng:
• **Gia tốc tăng trưởng (VPH - Views Per Hour):** Lượt xem tăng vọt theo từng giờ, chứng tỏ thuật toán đang đẩy mạnh đề xuất trên trang chủ.
• **Chỉ số Đột biến (Outlier Multiplier):** Video có Outlier $\\ge 3.0\\times$ (views gấp 3 lần lượng subs của kênh) chứng minh nội dung có sức hút vượt ra ngoài lượng khán giả quen thuộc.
• **Giữ chân khán giả:** Video có phần mở đầu (Hook) hấp dẫn trong 15 giây đầu và giữ chân người xem lâu giúp YouTube tiếp tục lan tỏa video.`;
  } else if (qLower.includes("ypp") || qLower.includes("kiếm tiền") || qLower.includes("điều kiện")) {
    fallbackReply = `**Điều kiện bật kiếm tiền YouTube Partner Program (YPP):**

Để tham gia mạng lưới đối tác kiếm tiền của YouTube, kênh của bạn cần:
1. **Người đăng ký:** Tối thiểu **1.000 Subscribers**.
2. **Thời lượng xem:**
   • Đạt **4.000 giờ xem công khai hợp lệ** trong 12 tháng gần nhất (cho video dài).
   • HOẶC **10 triệu lượt xem YouTube Shorts công khai** trong 90 ngày gần nhất.
3. **Tiêu chuẩn tài khoản:**
   • Không có gậy vi phạm Nguyên tắc cộng đồng còn hiệu lực.
   • Đã bật Xác minh 2 bước cho tài khoản Google.
   • Đã liên kết tài khoản Google AdSense đang hoạt động.`;
  } else if (qLower.includes("reused") || qLower.includes("tái sử dụng") || qLower.includes("bản quyền") || qLower.includes("fair use")) {
    fallbackReply = `**Chính sách Bản quyền & Nội dung Tái sử dụng (Reused Content):**

• **Nội dung tái sử dụng:** YouTube cấm việc lấy video của người khác đăng lại mà không thêm giá trị mới (thiếu bình luận gốc, không lồng tiếng riêng, cắt ghép máy móc).
• **Sử dụng hợp lý (Fair Use):** Chỉ được trích dẫn đoạn ngắn để phân tích, phê bình, đưa tin hoặc giảng dạy, và bắt buộc phải có giọng nói bình luận cá nhân mang tính biến đổi đáng kể.
• **Tránh gậy bản quyền:** Luôn sử dụng nhạc miễn phí bản quyền (YouTube Audio Library) và tự ghi hình hoặc tự lồng tiếng cho nội dung.`;
  } else {
    // Trả lời cô đọng từ các tài liệu tìm được
    fallbackReply = retrievedChunks.map(c => `**${c.title}**\n${c.content}`).join("\n\n");
  }

  return {
    reply: fallbackReply,
    sources: retrievedChunks.map(c => ({ title: c.title, category: c.category }))
  };
}
