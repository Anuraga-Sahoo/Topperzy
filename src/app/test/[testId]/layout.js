import connectMongo from '@/lib/db';
import Quiz from '@/models/Quiz';

export async function generateMetadata({ params }) {
    const { testId } = await params;

    let quizTitle = "Practice Test";
    let quizDesc = "Take this mock test and improve your score on Topperzy.";

    try {
        await connectMongo();
        if (testId && testId.length === 24) {
            const quiz = await Quiz.findById(testId).select('title description testType associatedExamName').lean();
            if (quiz) {
                quizTitle = `${quiz.title} (${quiz.testType || 'Practice'}) - Topperzy`;
                quizDesc = quiz.description || `Test your knowledge with our ${quiz.title} for ${quiz.associatedExamName || 'competitive exams'}.`;
            }
        }
    } catch (error) {
        console.error("Layout generateMetadata Error:", error);
    }

    return {
        title: quizTitle,
        description: quizDesc,
        openGraph: {
            title: quizTitle,
            description: quizDesc,
        },
        twitter: {
            title: quizTitle,
            description: quizDesc,
        }
    };
}

export default function TestLayout({ children }) {
    return <>{children}</>;
}
