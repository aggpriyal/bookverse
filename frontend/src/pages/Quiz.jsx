import { useEffect, useState } from 'react';
import api from '../services/api';

const questions = [
    {
        question: 'What kind of story would you pick?',
        options: [
            { text: 'A love story with funny moments', genre: 'romcom' },
            { text: 'A mysterious story with twists', genre: 'thriller' },
            { text: 'A journey through space or the future', genre: 'science-fiction' },
            { text: 'Something based on real life', genre: 'non-fiction' }
        ]
    },
    {
        question: 'What keeps you reading?',
        options: [
            { text: 'A cute relationship', genre: 'romcom' },
            { text: 'A surprising plot twist', genre: 'thriller' },
            { text: 'An exciting futuristic world', genre: 'science-fiction' },
            { text: 'Learning something useful', genre: 'non-fiction' }
        ]
    },
    {
        question: 'Which character would you follow?',
        options: [
            { text: 'Two people falling in love', genre: 'romcom' },
            { text: 'A detective solving a crime', genre: 'thriller' },
            { text: 'An astronaut exploring another planet', genre: 'science-fiction' },
            { text: 'Someone overcoming a real-life challenge', genre: 'non-fiction' }
        ]
    },
    {
        question: 'Pick your ideal movie night.',
        options: [
            { text: 'A romantic comedy', genre: 'romcom' },
            { text: 'A psychological mystery', genre: 'thriller' },
            { text: 'A futuristic adventure', genre: 'science-fiction' },
            { text: 'An inspiring documentary', genre: 'non-fiction' }
        ]
    },
    {
        question: 'What do you want a book to make you feel?',
        options: [
            { text: 'Warm and happy', genre: 'romcom' },
            { text: 'Curious and nervous', genre: 'thriller' },
            { text: 'Amazed by new possibilities', genre: 'science-fiction' },
            { text: 'Inspired to improve myself', genre: 'non-fiction' }
        ]
    },
    {
        question: 'Choose your ideal reading setting.',
        options: [
            { text: 'A cosy café', genre: 'romcom' },
            { text: 'A dark room during a storm', genre: 'thriller' },
            { text: 'Somewhere under the stars', genre: 'science-fiction' },
            { text: 'A quiet study room', genre: 'non-fiction' }
        ]
    },
    {
        question: 'Which book title would catch your attention?',
        options: [
            { text: 'The Art of Falling in Love', genre: 'romcom' },
            { text: 'The Secret Behind the Door', genre: 'thriller' },
            { text: 'Beyond the Stars', genre: 'science-fiction' },
            { text: 'The Power of Small Habits', genre: 'non-fiction' }
        ]
    },
    {
        question: 'What kind of ending do you enjoy most?',
        options: [
            { text: 'A happy ending that leaves me smiling', genre: 'romcom' },
            { text: 'A twist I never saw coming', genre: 'thriller' },
            { text: 'An ending that makes me imagine more worlds', genre: 'science-fiction' },
            { text: 'A meaningful lesson I can use in life', genre: 'non-fiction' }
        ]
    },
    {
        question: 'If you could step into a book, where would you go?',
        options: [
            { text: 'A charming town full of love and friendships', genre: 'romcom' },
            { text: 'A city hiding a dangerous secret', genre: 'thriller' },
            { text: 'A distant planet in another galaxy', genre: 'science-fiction' },
            { text: 'A journey of discovery and personal growth', genre: 'non-fiction' }
        ]
    },
    {
        question: 'What would make you recommend a book to a friend?',
        options: [
            { text: 'It made me laugh and believe in love', genre: 'romcom' },
            { text: 'I could not put it down until the end', genre: 'thriller' },
            { text: 'It introduced me to an incredible new world', genre: 'science-fiction' },
            { text: 'It genuinely changed how I think', genre: 'non-fiction' }
        ]
    }
];

const genreDetails = {
    romcom: {
        name: 'The Romantic',
        description: 'You enjoy warmth, relationships and stories that make you smile. You love characters, emotions and a little bit of magic in everyday life.'
    },
    thriller: {
        name: 'The Mystery Seeker',
        description: 'You love suspense, unexpected turns and stories that keep you guessing. You enjoy putting the pieces together until everything makes sense.'
    },
    'science-fiction': {
        name: 'The Explorer',
        description: 'Your imagination has no limits. You enjoy futuristic ideas, extraordinary worlds and stories that challenge what you think is possible.'
    },
    'non-fiction': {
        name: 'The Curious Mind',
        description: 'You love learning, discovering new perspectives and finding ideas that can make a difference in your everyday life.'
    }
};

function getQuizKey() {
    try {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        return user?.email
            ? `quiz_history_${user.email.toLowerCase()}`
            : 'quiz_history_guest';
    } catch {
        return 'quiz_history_guest';
    }
}

function Quiz() {
    const [mode, setMode] = useState('intro');
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [history, setHistory] = useState([]);
    const [selectedResult, setSelectedResult] = useState(null);
    const [books, setBooks] = useState([]);

    const [quizKey, setQuizKey] = useState(getQuizKey);

    useEffect(() => {
        function updateQuizKey() {
            setQuizKey(getQuizKey());
        }

        window.addEventListener('auth-changed', updateQuizKey);

        return () => {
            window.removeEventListener('auth-changed', updateQuizKey);
        };
    }, []);

    useEffect(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(quizKey)) || [];
            setHistory(saved);
        } catch {
            setHistory([]);
        }
        setSelectedResult(null);
        setMode('intro');
    }, [quizKey]);

    useEffect(() => {
        async function fetchBooks() {
            try {
                const response = await api.get('/books');
                setBooks(response.data);
            } catch (error) {
                console.error('Could not load recommendation books:', error);
            }
        }

        fetchBooks();
    }, []);

    function startQuiz() {
        setAnswers({});
        setQuestionIndex(0);
        setSelectedResult(null);
        setMode('quiz');
    }

    function chooseAnswer(genre) {
        setAnswers(prev => ({
            ...prev,
            [questionIndex]: genre
        }));
    }

    function finishQuiz() {
        const scores = {
            romcom: 0,
            thriller: 0,
            'science-fiction': 0,
            'non-fiction': 0
        };

        Object.values(answers).forEach(genre => {
            scores[genre]++;
        });

        const highestScore = Math.max(...Object.values(scores));
        const topGenre = Object.keys(scores).find(
            genre => scores[genre] === highestScore
        );

        const result = {
            id: `${Date.now()}`,
            date: new Date().toISOString(),
            genre: topGenre,
            scores,
            answers
        };

        const updatedHistory = [result, ...history];

        setHistory(updatedHistory);
        localStorage.setItem(quizKey, JSON.stringify(updatedHistory));

        setSelectedResult(result);
        setMode('result');
    }

    function nextQuestion() {
        if (questionIndex === questions.length - 1) {
            finishQuiz();
        } else {
            setQuestionIndex(prev => prev + 1);
        }
    }

    function viewResult(result) {
        setSelectedResult(result);
        setMode('result');
    }

    const currentQuestion = questions[questionIndex];
    const resultDetails = selectedResult
        ? genreDetails[selectedResult.genre]
        : null;

    const recommendedBooks = selectedResult
        ? books.filter(book =>
            book.genre?.toLowerCase() === selectedResult.genre
        ).slice(0, 3)
        : [];

    return (
        <main className="quiz-page">
            <section className="quiz-container">

                <div className="quiz-heading">
                    <span>BOOKVERSE DISCOVERY</span>
                    <h1>
                        Find your <i>book taste.</i>
                    </h1>
                    <p>
                        Every reader has a world of their own.
                        Discover yours through ten simple questions.
                    </p>
                </div>

                {mode === 'intro' && (
                    <div className="quiz-intro">
                        <div className="quiz-intro-number">10</div>
                        <h2>Ten questions. One reading personality.</h2>
                        <p>
                            There are no right or wrong answers.
                            Just choose what feels most like you.
                        </p>

                        <button className="quiz-button" onClick={startQuiz}>
                            START THE QUIZ <span>↗</span>
                        </button>

                        {history.length > 0 && (
                            <div className="quiz-history">
                                <h3>YOUR PREVIOUS RESULTS</h3>

                                {history.map((result, index) => (
                                    <div className="quiz-history-item" key={result.id}>
                                        <div>
                                            <span>
                                                ATTEMPT {history.length - index}
                                            </span>
                                            <p>
                                                {genreDetails[result.genre]?.name}
                                            </p>
                                            <small>
                                                {new Date(result.date).toLocaleDateString('en-IN')}
                                            </small>
                                        </div>

                                        <button onClick={() => viewResult(result)}>
                                            VIEW RESULT ↗
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {mode === 'quiz' && (
                    <div className="quiz-active">

                        <div className="quiz-progress-info">
                            <span>
                                QUESTION {String(questionIndex + 1).padStart(2, '0')}
                                {' / 10'}
                            </span>
                            <span>{(questionIndex + 1) * 10}%</span>
                        </div>

                        <div className="quiz-progress-track">
                            <div
                                className="quiz-progress-fill"
                                style={{ width: `${(questionIndex + 1) * 10}%` }}
                            />
                        </div>

                        <div className="quiz-question">
                            <h2>
                                {String(questionIndex + 1).padStart(2, '0')}.
                                {' '}{currentQuestion.question}
                            </h2>

                            <div className="quiz-options">
                                {currentQuestion.options.map((option, index) => (
                                    <label
                                        key={option.genre}
                                        className={
                                            answers[questionIndex] === option.genre
                                                ? 'quiz-option selected'
                                                : 'quiz-option'
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name={`question-${questionIndex}`}
                                            value={option.genre}
                                            checked={answers[questionIndex] === option.genre}
                                            onChange={() => chooseAnswer(option.genre)}
                                        />
                                        <span className="quiz-option-letter">
                                            {String.fromCharCode(65 + index)}
                                        </span>
                                        <span>{option.text}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="quiz-navigation">
                            <button
                                className="quiz-back-button"
                                onClick={() => setQuestionIndex(prev => prev - 1)}
                                disabled={questionIndex === 0}
                            >
                                ← BACK
                            </button>

                            <button
                                className="quiz-button"
                                onClick={nextQuestion}
                                disabled={!answers[questionIndex]}
                            >
                                {questionIndex === 9 ? 'SEE MY RESULT' : 'NEXT QUESTION'}
                                <span>↗</span>
                            </button>
                        </div>
                    </div>
                )}

                {mode === 'result' && selectedResult && (
                    <div className="quiz-result">
                        <span>YOUR BOOKVERSE PERSONALITY</span>

                        <h2>{resultDetails.name}</h2>

                        <p>{resultDetails.description}</p>

                        <div className="quiz-result-genre">
                            YOUR TOP GENRE
                            <strong>
                                {selectedResult.genre.replace('-', ' ').toUpperCase()}
                            </strong>
                        </div>

                        <div className="quiz-score-list">
                            {Object.entries(selectedResult.scores).map(([genre, score]) => (
                                <div className="quiz-score-row" key={genre}>
                                    <span>{genre.replace('-', ' ')}</span>
                                    <div>
                                        <span style={{ width: `${score * 10}%` }} />
                                    </div>
                                    <strong>{score}/10</strong>
                                </div>
                            ))}
                        </div>

                        <h3 className="quiz-recommendation-heading">
                            STORIES FOR YOUR TASTE
                        </h3>

                        {recommendedBooks.length > 0 ? (
                            <div className="quiz-recommendations">
                                {recommendedBooks.map(book => (
                                    <div className="quiz-recommendation" key={book._id}>
                                        <img
                                            src={
                                                book.image?.startsWith('http')
                                                    ? book.image
                                                    : `http://localhost:3000${book.image || ''}`
                                            }
                                            alt={book.title}
                                        />
                                        <h4>{book.title}</h4>
                                        <p>{book.author}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p>
                                Explore the collection to discover books in this genre.
                            </p>
                        )}

                        <div className="quiz-result-actions">
                            <button className="quiz-button" onClick={startQuiz}>
                                RETAKE QUIZ <span>↗</span>
                            </button>

                            <button
                                className="quiz-back-button"
                                onClick={() => setMode('intro')}
                            >
                                VIEW ALL ATTEMPTS
                            </button>
                        </div>
                    </div>
                )}

            </section>
        </main>
    );
}

export default Quiz;
