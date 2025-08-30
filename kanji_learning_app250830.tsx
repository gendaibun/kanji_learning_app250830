import React, { useState, useEffect } from 'react';
import { Shuffle, BookOpen, Trophy, RotateCcw } from 'lucide-react';

const KanjiLearningApp = () => {
  // 語句データ（外形的ニュアンスからの勘違い選択肢用データも含む）
  const vocabData = [
    {
      kanji: "旧知",
      reading: "きゅうち",
      meaning: "古くからの知り合い。むかしなじみ。",
      misleadingChoice: "古い知識や情報のこと。"
    },
    {
      kanji: "周到",
      reading: "しゅうとう", 
      meaning: "すみずみまで注意が行き届いて、手抜かりのないさま。",
      misleadingChoice: "周りに到着すること。"
    },
    {
      kanji: "修辞",
      reading: "しゅうじ",
      meaning: "言葉を効果的に使って、適切に表現すること。",
      misleadingChoice: "言葉を修めて直すこと。"
    },
    {
      kanji: "謙譲語",
      reading: "けんじょうご",
      meaning: "敬語の一種で、自分の行為をへりくだって表現する語。",
      misleadingChoice: "謙虚に譲り合う言葉のこと。"
    },
    {
      kanji: "要請",
      reading: "ようせい",
      meaning: "必要なこととして、実現を願い求めること。",
      misleadingChoice: "重要な政治のこと。"
    },
    {
      kanji: "成否",
      reading: "せいひ",
      meaning: "物事が成功するかしないかということ。",
      misleadingChoice: "正しいか正しくないかということ。"
    },
    {
      kanji: "無頓着",
      reading: "むとんちゃく",
      meaning: "気にしないこと。物事にこだわらないこと。",
      misleadingChoice: "何も身につけていないこと。"
    },
    {
      kanji: "鈍感",
      reading: "どんかん",
      meaning: "感じ方のにぶいこと。気のきかないこと。",
      misleadingChoice: "感情が鈍くて寒いこと。"
    },
    {
      kanji: "冠婚葬祭",
      reading: "かんこんそうさい",
      meaning: "元服・婚礼・葬儀・祖先の祭祀のこと。",
      misleadingChoice: "冠を婚礼で葬る祭りのこと。"
    },
    {
      kanji: "口上",
      reading: "こうじょう",
      meaning: "口頭で伝えること。また、その内容。",
      misleadingChoice: "口の上の部分のこと。"
    },
    {
      kanji: "誇張",
      reading: "こちょう",
      meaning: "実際の様子よりもおおげさに表すこと。",
      misleadingChoice: "誇らしく張り出すこと。"
    },
    {
      kanji: "立身出世",
      reading: "りっしんしゅっせ",
      meaning: "高い官職や地位につき、有名になること。",
      misleadingChoice: "身を立てて世に出ること。"
    },
    {
      kanji: "談話",
      reading: "だんわ",
      meaning: "はなしをすること。くつろいで会話を交わすこと。",
      misleadingChoice: "談合して話し合うこと。"
    },
    {
      kanji: "仲裁",
      reading: "ちゅうさい",
      meaning: "争いの間に入って両者を和解させること。",
      misleadingChoice: "仲間の中で裁くこと。"
    },
    {
      kanji: "口達者",
      reading: "くちだっしゃ",
      meaning: "言葉巧みに話すこと。よくしゃべること。",
      misleadingChoice: "口で物を運ぶのが上手なこと。"
    },
    {
      kanji: "不実",
      reading: "ふじつ",
      meaning: "真心がなく、情愛に欠けること。",
      misleadingChoice: "実がならないこと。"
    },
    {
      kanji: "無味無臭",
      reading: "むみむしゅう",
      meaning: "味もなく臭いもしないこと。",
      misleadingChoice: "無駄で無意味で臭いこと。"
    },
    {
      kanji: "膏薬",
      reading: "こうやく",
      meaning: "脂肪油類に種々の薬物を加えて作った外用薬。",
      misleadingChoice: "高い薬のこと。"
    },
    {
      kanji: "原理主義",
      reading: "げんりしゅぎ",
      meaning: "聖典などに根拠をもつ教義・規範などを厳守する思想。",
      misleadingChoice: "原始的な理由を主張する主義。"
    },
    {
      kanji: "自閉",
      reading: "じへい",
      meaning: "心理的に自己の殻に閉じこもること。",
      misleadingChoice: "自分を閉じ込めて取りしまること。"
    },
    {
      kanji: "危惧",
      reading: "きぐ",
      meaning: "あやぶみおそれること。",
      misleadingChoice: "危険を顧みること。"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userReadingAnswer, setUserReadingAnswer] = useState('');
  const [userMeaningAnswer, setUserMeaningAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [usedVocabs, setUsedVocabs] = useState([]);
  const [gameCompleted, setGameCompleted] = useState(false);

  // 問題タイプ
  const questionTypes = [
    { type: 'reading', label: '読み問題', icon: '📖' },
    { type: 'meaning', label: '意味問題', icon: '💭' }
  ];

  // ランダムに問題を生成（読みと意味をセットで、一度のみ出題）
  const generateQuestion = () => {
    // まだ出題されていない語句を取得
    const availableVocabs = vocabData.filter(vocab => !usedVocabs.includes(vocab.kanji));
    
    // 全ての語句が出題済みの場合、ゲーム終了
    if (availableVocabs.length === 0) {
      setGameCompleted(true);
      return;
    }
    
    const randomVocab = availableVocabs[Math.floor(Math.random() * availableVocabs.length)];
    
    // 使用済み語句リストに追加
    setUsedVocabs([...usedVocabs, randomVocab.kanji]);
    
    // 意味問題の選択肢を生成（難しめに、字面からの勘違いを含む）
    const otherVocabs = vocabData.filter(v => v.kanji !== randomVocab.kanji);
    const wrongChoices = [];
    
    // 必ず字面からの勘違い選択肢を1つ含める
    wrongChoices.push(randomVocab.misleadingChoice);
    
    // 残り1つは類似性のある語句から選択
    const similarCandidates = otherVocabs.filter(v => {
      const correctMeaning = randomVocab.meaning;
      const candidateMeaning = v.meaning;
      
      // キーワードが重複している、または語句の長さが似ている場合を優先
      return correctMeaning.length > 15 && candidateMeaning.length > 15 ||
             correctMeaning.includes('こと') && candidateMeaning.includes('こと') ||
             correctMeaning.includes('さま') && candidateMeaning.includes('さま');
    });
    
    // 類似候補から選択、不足分はランダムで補完
    let attempts = 0;
    while (wrongChoices.length < 2 && attempts < 10) {
      let randomChoice;
      if (similarCandidates.length > 0 && wrongChoices.length === 1) {
        randomChoice = similarCandidates[Math.floor(Math.random() * similarCandidates.length)];
      } else {
        randomChoice = otherVocabs[Math.floor(Math.random() * otherVocabs.length)];
      }
      
      if (!wrongChoices.includes(randomChoice.meaning)) {
        wrongChoices.push(randomChoice.meaning);
      }
      attempts++;
    }
    
    // 選択肢をシャッフル
    const allChoices = [randomVocab.meaning, ...wrongChoices];
    const shuffledChoices = allChoices.sort(() => Math.random() - 0.5);
    
    const question = {
      vocab: randomVocab,
      kanji: randomVocab.kanji,
      readingAnswer: randomVocab.reading,
      meaningAnswer: randomVocab.meaning,
      meaningChoices: shuffledChoices
    };
    
    setCurrentQuestion(question);
    setUserReadingAnswer('');
    setUserMeaningAnswer('');
    setFeedback('');
    setShowAnswer(false);
  };

  // 答えをチェック
  const checkAnswer = () => {
    if (!userReadingAnswer.trim()) {
      setFeedback('読みを入力してください！');
      return;
    }
    if (!userMeaningAnswer) {
      setFeedback('意味の選択肢を選んでください！');
      return;
    }

    const readingCorrect = userReadingAnswer.trim() === currentQuestion.readingAnswer;
    const meaningCorrect = userMeaningAnswer === currentQuestion.meaningAnswer;
    
    let correctCount = 0;
    if (readingCorrect) correctCount++;
    if (meaningCorrect) correctCount++;
    
    if (correctCount === 2) {
      setScore(score + 2);
      setFeedback('🎉 完全正解！（両方正解）');
    } else if (correctCount === 1) {
      setScore(score + 1);
      setFeedback('⭐ 部分正解（1問正解）');
    } else {
      setFeedback('❌ 不正解（両方間違い）');
    }
    
    setTotalQuestions(totalQuestions + 1);
    setShowAnswer(true);
  };

  // ゲーム開始
  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setTotalQuestions(0);
    generateQuestion();
  };

  // リセット
  const resetGame = () => {
    setGameStarted(false);
    setCurrentQuestion(null);
    setScore(0);
    setTotalQuestions(0);
    setFeedback('');
    setUserAnswer('');
    setShowAnswer(false);
  };

  // 次の問題
  const nextQuestion = () => {
    generateQuestion();
  };

  // Enterキーでの回答送信
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !showAnswer && userReadingAnswer.trim() && userMeaningAnswer) {
      checkAnswer();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-800 mb-2 flex items-center justify-center gap-2">
            <BookOpen className="w-8 h-8" />
            高２標準現代文　第１講　漢字マスター
          </h1>
        </div>

        {!gameStarted ? (
          /* スタート画面 */
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">ようこそ！</h2>
              <p className="text-gray-600 mb-6">
                各語句について、読みと意味の問題をセットで出題します。<br/>
                両方正解で2点、1つ正解で1点となります。
              </p>
              
              <div className="bg-indigo-50 rounded-lg p-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-800 mb-1">
                    全{vocabData.length}問（{vocabData.length * 2}点満点）
                  </div>
                  <div className="text-sm text-indigo-600">
                    すべての語句が一度ずつ出題されます
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">📖</div>
                <div className="font-medium text-gray-800">読み問題</div>
                <div className="text-sm text-gray-600 mt-1">漢字の読みを答える</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="text-2xl mb-2">💭</div>
                <div className="font-medium text-gray-800">意味問題</div>
                <div className="text-sm text-gray-600 mt-1">3択から正しい意味を選ぶ</div>
              </div>
            </div>

            <button
              onClick={startGame}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors duration-200 flex items-center gap-2 mx-auto"
            >
              <Shuffle className="w-5 h-5" />
              ゲームスタート
            </button>
          </div>
        ) : (
          /* ゲーム画面 */
          <div className="space-y-6">
            {/* スコア表示 */}
            <div className="bg-white rounded-xl shadow-lg p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    <span className="font-medium">スコア: {score}/{vocabData.length * 2}</span>
                  </div>
                  <div className="text-sm text-gray-500">
                    進行: {totalQuestions}/{vocabData.length}
                    {totalQuestions > 0 && (
                      <span className="ml-2">
                        ({Math.round((score / (totalQuestions * 2)) * 100)}%)
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={resetGame}
                  className="flex items-center gap-1 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  リセット
                </button>
              </div>
            </div>

            {/* ゲーム完了画面 */}
            {gameCompleted && (
              <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                <div className="text-6xl mb-4">🎊</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">お疲れさまでした！</h2>
                <div className="bg-indigo-50 rounded-lg p-6 mb-6">
                  <div className="text-3xl font-bold text-indigo-800 mb-2">
                    最終スコア: {score}/{vocabData.length * 2}点
                  </div>
                  <div className="text-lg text-indigo-600">
                    正答率: {Math.round((score / (vocabData.length * 2)) * 100)}%
                  </div>
                </div>
                <div className="mb-6">
                  {score === vocabData.length * 2 ? (
                    <p className="text-green-600 font-medium">🏆 パーフェクト！全問正解です！</p>
                  ) : score >= vocabData.length * 1.5 ? (
                    <p className="text-blue-600 font-medium">🌟 素晴らしい！よくできました！</p>
                  ) : score >= vocabData.length ? (
                    <p className="text-yellow-600 font-medium">👍 頑張りました！復習してさらに向上しよう！</p>
                  ) : (
                    <p className="text-orange-600 font-medium">💪 もう一度チャレンジして完全マスターを目指そう！</p>
                  )}
                </div>
                <button
                  onClick={resetGame}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors duration-200 flex items-center gap-2 mx-auto"
                >
                  <RotateCcw className="w-5 h-5" />
                  もう一度チャレンジ
                </button>
              </div>
            )}

            {/* 問題 */}
            {currentQuestion && !gameCompleted && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="mb-6 text-center">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">「{currentQuestion.kanji}」</h2>
                  <p className="text-gray-600">この語句について、読みと意味を答えてください</p>
                </div>

                {!showAnswer ? (
                  <div className="space-y-8">
                    {/* 読み問題 */}
                    <div className="border-2 border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="bg-blue-100 text-blue-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                        読み問題
                      </h3>
                      <input
                        type="text"
                        value={userReadingAnswer}
                        onChange={(e) => setUserReadingAnswer(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="ひらがなで読みを入力してください"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
                        autoFocus
                      />
                    </div>

                    {/* 意味問題 */}
                    <div className="border-2 border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <span className="bg-green-100 text-green-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">2</span>
                        意味問題（3択選択肢）
                      </h3>
                      <div className="space-y-3">
                        {currentQuestion.meaningChoices.map((choice, index) => (
                          <button
                            key={index}
                            onClick={() => setUserMeaningAnswer(choice)}
                            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                              userMeaningAnswer === choice
                                ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                                : 'border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-medium bg-white">
                                {index + 1}
                              </span>
                              <span className="text-gray-800">{choice}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={checkAnswer}
                      disabled={!userReadingAnswer.trim() || !userMeaningAnswer}
                      className={`w-full py-4 rounded-lg font-medium transition-colors duration-200 text-lg ${
                        userReadingAnswer.trim() && userMeaningAnswer
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      両方の答えを確認
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className={`p-4 rounded-lg text-center ${
                      feedback.includes('完全正解') ? 'bg-green-50 text-green-800' : 
                      feedback.includes('部分正解') ? 'bg-yellow-50 text-yellow-800' :
                      'bg-red-50 text-red-800'
                    }`}>
                      <div className="font-medium text-lg">{feedback}</div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 読み問題の結果 */}
                      <div className={`border-2 rounded-lg p-4 ${
                        userReadingAnswer.trim() === currentQuestion.readingAnswer ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                      }`}>
                        <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                          <span className={`text-xl ${userReadingAnswer.trim() === currentQuestion.readingAnswer ? 'text-green-500' : 'text-red-500'}`}>
                            {userReadingAnswer.trim() === currentQuestion.readingAnswer ? '◯' : '❌'}
                          </span>
                          読み問題
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">あなたの答え: {userReadingAnswer || '未回答'}</p>
                        <p className="text-sm font-medium text-gray-800">正解: {currentQuestion.readingAnswer}</p>
                      </div>

                      {/* 意味問題の結果 */}
                      <div className={`border-2 rounded-lg p-4 ${
                        userMeaningAnswer === currentQuestion.meaningAnswer ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'
                      }`}>
                        <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                          <span className={`text-xl ${userMeaningAnswer === currentQuestion.meaningAnswer ? 'text-green-500' : 'text-red-500'}`}>
                            {userMeaningAnswer === currentQuestion.meaningAnswer ? '◯' : '❌'}
                          </span>
                          意味問題
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">あなたの答え: {userMeaningAnswer ? userMeaningAnswer.substring(0, 20) + '...' : '未選択'}</p>
                        <p className="text-sm font-medium text-gray-800">正解: {currentQuestion.meaningAnswer}</p>
                      </div>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h5 className="font-medium text-gray-800 mb-2">語句詳細</h5>
                      <p className="text-sm text-gray-600">
                        <strong>{currentQuestion.vocab.kanji}</strong>（{currentQuestion.vocab.reading}）<br/>
                        {currentQuestion.vocab.meaning}
                      </p>
                    </div>

                    <button
                      onClick={nextQuestion}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2 text-lg"
                    >
                      <Shuffle className="w-5 h-5" />
                      次の語句へ
                    </button>
                  </div>
                )}
                
                {feedback && !feedback.includes('入力') && !feedback.includes('選択') && (
                  <div className="mt-4 text-center text-sm text-gray-500">
                    {feedback.includes('完全正解') ? 'パーフェクト！' : 
                     feedback.includes('部分正解') ? 'もう少し！' : 'しっかり復習しよう！'}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default KanjiLearningApp;