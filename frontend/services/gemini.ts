

export const getLegalInsight = async (query: string): Promise<string> => {
  try {
    const response = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data.response || "Üzgünüm, şu an cevap üretemiyorum.";
  } catch (error) {
    console.error("API Error:", error);
    return "Hukuki asistan servisine şu an erişilemiyor.";
  }
};

