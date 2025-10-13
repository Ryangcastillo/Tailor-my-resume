// Extract keywords from job description
function extractKeywords(text: string): string[] {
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
    
    const wordCount = new Map<string, number>();
    words.forEach(word => {
        wordCount.set(word, (wordCount.get(word) || 0) + 1);
    });
    
    return Array.from(wordCount.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 20)
        .map(([word]) => word);
}

// Tailor the resume based on job keywords
function tailorResume(jobDesc: string, resume: string): string {
    if (!jobDesc.trim() || !resume.trim()) {
        return 'Please provide both job description and resume.';
    }
    
    const keywords = extractKeywords(jobDesc);
    const resumeLines = resume.split('\n');
    const scoredLines: [string, number][] = [];
    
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
const jobDescTextarea = document.getElementById('jobDesc') as HTMLTextAreaElement;
const resumeTextarea = document.getElementById('resume') as HTMLTextAreaElement;
const tailorBtn = document.getElementById('tailorBtn') as HTMLButtonElement;
const resultDiv = document.getElementById('result') as HTMLDivElement;
const outputDiv = document.getElementById('output') as HTMLDivElement;
const copyBtn = document.getElementById('copyBtn') as HTMLButtonElement;

// Event listeners
tailorBtn.addEventListener('click', () => {
    const jobDesc = jobDescTextarea.value;
    const resume = resumeTextarea.value;
    
    const tailored = tailorResume(jobDesc, resume);
    outputDiv.textContent = tailored;
    resultDiv.classList.remove('hidden');
});

copyBtn.addEventListener('click', async () => {
    const text = outputDiv.textContent || '';
    
    try {
        await navigator.clipboard.writeText(text);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    } catch (err) {
        alert('Failed to copy to clipboard');
    }
});