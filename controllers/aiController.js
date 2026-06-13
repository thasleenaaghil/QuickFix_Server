const {GoogleGenerativeAI} = require('@google/generative-ai')
const { model } = require('mongoose')

const gemini = require('@google/generative-ai')
console.log(gemini);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

exports.askAI = async(req,res)=>{
    try {
        const {problem} = req.body
        const model = genAI.getGenerativeModel({
            model:"gemini-2.5-flash"
        })
        const prompt = `You are QuickFix AI Assistant
        User problem:${problem}
        Rules:
        -keep answer under 20 words
        - Reccommend  mechanic like plumber,electrician,carpenter
        - Give one short reason
        Format:
        Service:,
        Reason:
        `
        const result = await model.generateContent(prompt)
        res.status(200).json({
            answer:result.response.text()
        })
    } catch (error) {
        res.status(500).json(error)
    }
}