// 1. Carrega o sistema de segurança (lê o arquivo .env)
require('dotenv').config();

// 2. Importa a biblioteca do Google Gemini
const { GoogleGenerativeAI } = require("@google/generative-ai");

// 3. Verifica se a chave foi carregada corretamente do arquivo .env
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
    console.error("❌ ERRO: Chave da API não encontrada. Verifique se o arquivo .env existe e tem a chave!");
    process.exit(1);
}

// 4. Conecta com a IA usando a sua chave secreta - CRIADO AQUI, FORA DA FUNÇÃO
const genAI = new GoogleGenerativeAI(apiKey); 

async function executarAgente() {
    try {
        console.log("⏳ Consultando o Conselho Jedi (Conectando ao Gemini)...");

        // 5. ESCOLHA DO MODELO CORRIGIDA: Usando 'gemini-2.5-flash'
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // 6. ENGENHARIA DE PROMPT (Desafio Cumprido: API com Persona Yoda)
        const prompt = "Explique o que é uma API (Application Programming Interface). Você deve falar como o Mestre Yoda de Star Wars, invertendo as frases e usando metáforas sobre a Força e os Cavaleiros Jedi. Seja breve e sábio.";

        // 7. Envia a pergunta e espera a resposta
        const result = await model.generateContent(prompt);
        const resposta = result.response.text();

        console.log("\n🟢 [MESTRE YODA IA]:");
        console.log("--------------------------------------------------");
        console.log(resposta);
        console.log("--------------------------------------------------");
        console.log("\n✅ Missão Concluída. Que a Força esteja com você!");

    } catch (erro) {
        console.error("❌ Houve uma perturbação na Força (Erro):", erro.message);
    }
}

// Roda o sistema
executarAgente();