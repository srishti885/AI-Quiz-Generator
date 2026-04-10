/**
 * AI Neural Logic (Pure JS Version)
 */

export const analyzePerformance = (results) => {
    const { correctAnswers, totalQuestions, timeTaken } = results;
    
    const accuracy = (correctAnswers / totalQuestions) * 100;
    const avgTimePerQuestion = timeTaken / totalQuestions;
    
    const speedScore = Math.max(0, 100 - (avgTimePerQuestion * 2));
    const neuralIndex = (accuracy * 0.7) + (speedScore * 0.3);

    let evaluation = {};

    if (neuralIndex >= 85) {
        evaluation = {
            tier: "Grandmaster",
            label: "Neural Ace",
            recommendation: "Mastered. Move to Advanced System Architecture.",
            nextDifficulty: "HARD"
        };
    } else if (neuralIndex >= 60) {
        evaluation = {
            tier: "Elite",
            label: "Fast Learner",
            recommendation: "Solid foundation. Focus on Design Patterns.",
            nextDifficulty: "MEDIUM"
        };
    } else {
        evaluation = {
            tier: "Striver",
            label: "Developing Brain",
            recommendation: "Fundamentals need polish. Review Core Concepts.",
            nextDifficulty: "EASY"
        };
    }

    return {
        accuracy,
        neuralIndex: Math.round(neuralIndex),
        avgTime: avgTimePerQuestion.toFixed(1),
        ...evaluation
    };
};

export const getAIFeedback = (neuralIndex) => {
    const messages = [
        "Your neural patterns are evolving rapidly.",
        "Precision is high, but response velocity can be optimized.",
        "Focus on the weak nodes identified.",
        "Your cognitive load handling is above average."
    ];
    return messages[Math.floor(Math.random() * messages.length)];
};