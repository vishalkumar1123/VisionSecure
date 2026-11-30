export type AssistantLanguage = "english" | "hindi" | "hinglish"

const hinglishWords = /\b(aap|apko|aapko|batao|bataye|bataiye|chahiye|karna|karwana|lagana|lagwana|kaise|kitna|kitne|kya|mera|meri|mere|mujhe|humko|hamare|ghar|dukan|dukkan|hai|hain|hoga|hogi|wala|wali|liye)\b/gi

export function detectAssistantLanguage(message: string): AssistantLanguage {
  if (/[\u0900-\u097f]/.test(message)) return "hindi"
  const matches = message.match(hinglishWords) || []
  return matches.length >= 2 ? "hinglish" : "english"
}

export function networkFallbackReply(language: AssistantLanguage, serviceTitle?: string) {
  if (language === "hindi") {
    return serviceTitle
      ? `${serviceTitle} की जानकारी सेवा पेज पर उपलब्ध है। सही सुझाव के लिए संपत्ति का प्रकार, मुख्य समस्या और पहले से लगे उपकरण बताएं।`
      : "मैं आपको सही सेवा पेज या पूछताछ फॉर्म तक पहुँचा सकता हूँ। नीचे सेवा चुनें या अपना सवाल दोबारा पूछें।"
  }
  if (language === "hinglish") {
    return serviceTitle
      ? `${serviceTitle} ki details service page par available hain. Sahi guidance ke liye property type, main problem aur pehle se lage equipment bata dein.`
      : "Main aapko sahi service page ya enquiry form tak guide kar sakta hoon. Neeche service choose karein ya apna question dobara poochhein."
  }
  return serviceTitle
    ? `${serviceTitle} guidance is available on the service page. Share your property type, the main problem and any equipment already installed so the team can assess the requirement.`
    : "I can still guide you to the relevant service page or enquiry form. Choose a service below, or try your question again."
}
