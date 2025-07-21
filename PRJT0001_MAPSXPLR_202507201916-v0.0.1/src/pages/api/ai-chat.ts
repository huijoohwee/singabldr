export async function POST({ request }: { request: Request }) {
  try {
    const { message, context } = await request.json();
    
    // DeepSeek-R1:7b API集成
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-r1:7b',
        messages: [
          {
            role: 'system',
            content: '你是MAPSXPLR的AI助手，专门帮助用户进行地图探索、位置管理和路线规划。请用简洁、友好的语言回答用户问题。'
          },
          {
            role: 'user', 
            content: `${context ? `上下文信息：${JSON.stringify(context)}\n\n` : ''}用户问题：${message}`
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });
    
    if (!response.ok) {
      throw new Error(`API请求失败: ${response.status}`);
    }
    
    const data = await response.json();
    
    return new Response(JSON.stringify({
      success: true,
      message: data.choices[0].message.content,
      timestamp: new Date().toISOString()
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
  } catch (error) {
    console.error('AI Chat API Error:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: '抱歉，AI服务暂时不可用，请稍后再试。',
      timestamp: new Date().toISOString()
    }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }
}