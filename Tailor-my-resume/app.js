var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Extract keywords from job description
function extractKeywords(text) {
    const commonWords = new Set([
        'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
        'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'be', 'been',
        'have', 'has', 'had', 'will', 'would', 'should', 'could', 'may', 'might',
        'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'we', 'they'
    ]);
    const words = text.toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 3 && !commonWords.has(word));
    const wordCount = new Map();
    words.forEach(word => {
        wordCount.set(word, (wordCount.get(word) || 0) + 1);
    });
    return Array.from(wordCount.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20)
        .map(([word]) => word);
}
// Tailor the resume based on job keywords
function tailorResume(jobDesc, resume) {
    if (!jobDesc.trim() || !resume.trim()) {
        return 'Please provide both job description and resume.';
    }
    const keywords = extractKeywords(jobDesc);
    const resumeLines = resume.split('\n');
    const scoredLines = [];
    resumeLines.forEach(line => {
        let score = 0;
        const lowerLine = line.toLowerCase();
        keywords.forEach((keyword, index) => {
            if (lowerLine.includes(keyword)) {
                score += (keywords.length - index);
            }
        });
        scoredLines.push([line, score]);
    });
    // Sort lines by relevance, but keep non-empty lines
    const tailored = scoredLines
        .filter(([line]) => line.trim().length > 0)
        .sort((a, b) => b[1] - a[1])
        .map(([line]) => line)
        .join('\n');
    const summary = `\n--- Key Skills Match ---\nTop keywords found: ${keywords.slice(0, 10).join(', ')}\n\n--- Tailored Resume ---\n\n`;
    return summary + tailored;
}
// DOM elements
const jobDescTextarea = document.getElementById('jobDesc');
const resumeTextarea = document.getElementById('resume');
const tailorBtn = document.getElementById('tailorBtn');
const resultDiv = document.getElementById('result');
const outputDiv = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');
// Event listeners
tailorBtn.addEventListener('click', () => {
    const jobDesc = jobDescTextarea.value;
    const resume = resumeTextarea.value;
    const tailored = tailorResume(jobDesc, resume);
    outputDiv.textContent = tailored;
    resultDiv.classList.remove('hidden');
});
copyBtn.addEventListener('click', () => __awaiter(void 0, void 0, void 0, function* () {
    const text = outputDiv.textContent || '';
    try {
        yield navigator.clipboard.writeText(text);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }
    catch (err) {
        alert('Failed to copy to clipboard');
    }
}));
export {};
