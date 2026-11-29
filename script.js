
const survey = [
    {
        title: "Tâm lý kỳ vọng vào AI",
        questions: [
            {
                text: "Khi gặp một bài tập khó hoặc chưa từng thấy dạng, bạn tin tưởng khả năng của AI ở mức nào?",
                options: [
                    ["AI có thể gợi ý hướng làm, nhưng mình vẫn phải tự kiểm tra và chịu trách nhiệm về kết quả.", 2],
                    ["AI là công cụ tham khảo tốt, dù đôi khi giải sai hoặc đi lạc đề.", 1],
                    ["AI giải được hầu hết bài khó, mình chỉ cần đọc lướt cho hiểu là nộp được.", 3],
                    ["AI gần như chắc chắn giải đúng, không cần kiểm tra lại vẫn yên tâm.", 4]
                ]
            },
            {
                text: "Theo bạn, AI tác động thế nào đến điểm số và kết quả học tập của bản thân?",
                options: [
                    ["Giúp mình tiết kiệm thời gian tìm tài liệu, còn điểm cao hay thấp vẫn do mình tự học.", 2],
                    ["Chỉ hỗ trợ một phần nhỏ, mình vẫn thấy tự học truyền thống đáng tin cậy hơn.", 1],
                    ["Là yếu tố then chốt giúp mình cải thiện điểm số nhanh hơn so với tự xoay xở.", 3],
                    ["Quyết định phần lớn điểm số tốt của mình; thiếu AI thì rất khó giữ phong độ.", 4]
                ]
            },
            {
                text: "Bạn kỳ vọng ra sao về vai trò của AI so với thầy cô giáo trên lớp?",
                options: [
                    ["AI chỉ bổ trợ ngoài giờ học, không thể thay thế việc giảng dạy và dẫn dắt của thầy cô.", 1],
                    ["AI giải thích nhanh gọn một số ý, nhưng thầy cô vẫn hiểu sâu chương trình và cách học của mình hơn.", 2],
                    ["Nhiều thắc mắc mình hỏi AI còn dễ hiểu và nhanh hơn hỏi trực tiếp trên lớp.", 3],
                    ["Dần dần AI có thể thay thế phần lớn vai trò giải đáp của giáo viên.", 4]
                ]
            },
            {
                text: "Bạn đánh giá thế nào về độ chính xác và chiều sâu của câu trả lời do AI tạo ra?",
                options: [
                    ["AI hay bịa thông tin hoặc trả lời chung chung, cần đối chiếu kỹ với sách vở.", 1],
                    ["Khá ổn cho các ý tưởng ban đầu, nhưng bài sâu hoặc đặc thù vẫn dễ thiếu chính xác.", 2],
                    ["Thường khá chuẩn xác, chỉ thỉnh thoảng cần chỉnh sửa nhẹ cho hợp đề.", 3],
                    ["Rất đáng tin cậy, hiếm khi sai những điều cốt lõi.", 4]
                ]
            },
            {
                text: "Khi đứng trước một quyết định học tập (chọn cách ôn thi, chia thời gian, lập kế hoạch), bạn tin phương án nào hơn?",
                options: [
                    ["Tự cân nhắc dựa trên sức học và lịch trình thực tế của bản thân, có thể tham khảo thêm.", 1],
                    ["Tự lên kế hoạch trước rồi nhờ AI góp ý thêm cho chặt chẽ.", 2],
                    ["Phương án AI gợi ý thường khoa học và tối ưu hơn cách mình tự nghĩ.", 3],
                    ["Tin tưởng phương án của AI hơn hẳn vì AI phân tích được nhiều góc nhìn.", 4]
                ]
            },
            {
                text: "Bạn nghĩ sao về tương lai của học sinh ít dùng hoặc không dùng AI trong học tập và thi cử?",
                options: [
                    ["Vẫn học tốt bình thường nếu có phương pháp tư duy và nền tảng kiến thức vững.", 1],
                    ["Có thể chậm hơn một chút ở khâu tìm kiếm thông tin, nhưng không bị bỏ lại phía sau.", 2],
                    ["Dễ gặp bất lợi khi làm việc nhóm hoặc xử lý khối lượng thông tin lớn.", 3],
                    ["Chắc chắn bị tụt hậu rõ rệt cả trong kỳ thi lẫn công việc sau này.", 4]
                ]
            },
            {
                text: "Khi căng thẳng, áp lực học tập hoặc chán nản, bạn kỳ vọng AI hỗ trợ tinh thần thế nào?",
                options: [
                    ["Mình thích chia sẻ với người thân, bạn bè hoặc tự giải tỏa hơn là tâm sự với AI.", 1],
                    ["AI chỉ giúp sắp xếp lại đầu việc cho đỡ rối chứ không thay được sự thấu hiểu thật sự.", 2],
                    ["Trò chuyện với AI giúp mình bình tĩnh lại nhanh vì không bị phán xét.", 3],
                    ["AI hiểu tâm lý và đưa ra lời động viên hợp lý hơn nhiều người xung quanh.", 4]
                ]
            },
            {
                text: "Theo bạn, giữa kỹ năng ra lệnh (prompt) cho AI và nền tảng kiến thức của bản thân, yếu tố nào quan trọng hơn?",
                options: [
                    ["Kiến thức nền tảng quan trọng hơn hẳn; không có kiến thức thì không đánh giá được AI đúng hay sai.", 1],
                    ["Cả hai đều cần thiết, nhưng kiến thức nền vẫn là gốc để làm chủ công cụ.", 2],
                    ["Kỹ năng đặt câu hỏi cho AI ngày càng quan trọng không kém việc ghi nhớ kiến thức.", 3],
                    ["Biết cách ra lệnh cho AI hiệu quả quan trọng hơn việc tự nhớ nhiều kiến thức trong đầu.", 4]
                ]
            },
            {
                text: "Mỗi khi mở một công cụ AI để hỗ trợ học tập, tâm thế ban đầu của bạn thường là gì?",
                options: [
                    ["Coi đây là một nguồn gợi ý để thử nghiệm và kiểm chứng.", 1],
                    ["Tìm một vài ý tưởng hoặc giải thích ngắn gọn cho đỡ mất công tìm kiếm.", 2],
                    ["Mong nhận được câu trả lời sát đề để tiết kiệm thời gian làm bài.", 3],
                    ["Mặc định rằng công cụ sẽ đưa ra đáp án chuẩn chỉnh ngay từ lần đầu.", 4]
                ]
            },
            {
                text: "Bạn nhìn nhận AI như thế nào trong mối quan hệ với tư duy độc lập của học sinh?",
                options: [
                    ["Tư duy phản biện và khả năng tự lập luận của con người là thứ AI không thể thay thế.", 1],
                    ["AI chỉ là công cụ hỗ trợ thao tác, còn tư duy chính vẫn phải do người học quyết định.", 2],
                    ["Nếu biết tận dụng, AI giúp mở rộng tư duy nhanh hơn cách làm thủ công.", 3],
                    ["AI có thể làm thay phần lớn khâu phân tích và tổng hợp cho người học.", 4]
                ]
            }
        ],
        levels: [
            {
                min: 10, max: 17,
                name: "Kỳ vọng thấp / Thận trọng",
                description: "Học sinh giữ khoảng cách và đánh giá dè dặt khả năng của AI. Có sự cảnh giác cao với sai sót của công nghệ, nhưng đôi khi chưa khai thác hết lợi ích hỗ trợ hợp lý."
            },
            {
                min: 18, max: 29,
                name: "Kỳ vọng thực tế & Cân bằng",
                description: "Học sinh hiểu đúng vai trò công cụ của AI: biết tận dụng để tăng tốc độ học nhưng vẫn nhận diện giới hạn và giữ quyền kiểm soát tư duy của bản thân."
            },
            {
                min: 30, max: 40,
                name: "Kỳ vọng cao / Lý tưởng hóa AI",
                description: "Học sinh đặt niềm tin lớn vào độ chính xác và sự toàn năng của AI. Dễ nảy sinh tâm lý chủ quan, ít kiểm chứng lại kết quả và dễ hụt hẫng khi gặp câu trả lời sai."
            }
        ]
    },
    {
        title: "Mức độ phụ thuộc vào AI",
        questions: [
            {
                text: "Khi nhận một bài tập về nhà hoặc bài tự luyện, phản xạ đầu tiên của bạn là gì?",
                options: [
                    ["Đọc đề và tự suy nghĩ cách làm trước; chỉ tìm kiếm khi thật sự bí.", 1],
                    ["Tự làm thử một đoạn hoặc vạch ý chính, sau đó mới nhờ AI hỗ trợ thêm.", 2],
                    ["Mở AI lên hỏi hướng làm ngay từ đầu để đỡ mất thời gian mò mẫm.", 3],
                    ["Gửi thẳng đề bài cho AI để lấy lời giải hoặc bài làm hoàn chỉnh.", 4]
                ]
            },
            {
                text: "Bạn xử lý thế nào với văn bản, lời giải hoặc dàn ý do AI tạo ra khi làm bài nộp?",
                options: [
                    ["Chỉ lấy ý tham khảo và tự viết lại hoàn toàn bằng ngôn ngữ của mình.", 1],
                    ["Chỉnh sửa lại cấu trúc, thêm dẫn chứng cá nhân và kiểm tra lại nội dung trước khi nộp.", 2],
                    ["Sửa vài từ ngữ cho tự nhiên hơn rồi dùng làm bài nộp.", 3],
                    ["Sao chép gần như nguyên văn hoặc nộp thẳng vì thấy đã đủ ý.", 4]
                ]
            },
            {
                text: "Bạn cảm thấy thế nào nếu phải làm bài kiểm tra, viết bài hoặc thuyết trình mà không có AI?",
                options: [
                    ["Bình thường, vì mình vẫn quen làm việc độc lập từ trước.", 1],
                    ["Hơi chậm hơn bình thường một chút ở khâu tìm ý, nhưng vẫn xử lý được.", 2],
                    ["Khá lo lắng và mất tự tin, nhất là với những bài dài hoặc khó.", 3],
                    ["Rất lúng túng, bế tắc và sợ không hoàn thành nổi bài.", 4]
                ]
            },
            {
                text: "Quy trình làm bài tập của bạn thường diễn ra theo thứ tự nào?",
                options: [
                    ["Tự làm nháp hoặc lập dàn ý hoàn chỉnh rồi mới kiểm tra/đối chiếu.", 1],
                    ["Tự phác thảo ý chính, dùng AI gợi ý bổ sung rồi tự hoàn thiện.", 2],
                    ["Nhờ AI phác thảo trước, sau đó mình tự chỉnh sửa lại theo ý hiểu.", 3],
                    ["Để AI làm gần như từ đầu đến cuối, mình chỉ xem qua cho biết.", 4]
                ]
            },
            {
                text: "Thói quen đọc sách giáo khoa, vở ghi hoặc tài liệu tham khảo của bạn thay đổi sao từ khi dùng AI?",
                options: [
                    ["Vẫn đọc tài liệu gốc thường xuyên vì cần nắm chắc kiến thức hệ thống.", 1],
                    ["Đọc ít hơn một chút ở phần tra cứu, nhưng vẫn đọc kỹ khi ôn tập sâu.", 2],
                    ["Giảm rõ rệt; thường nhờ AI tóm tắt thay vì tự đọc dài dòng.", 3],
                    ["Hiếm khi mở sách giáo khoa hay tài liệu gốc nếu đã có AI giải đáp.", 4]
                ]
            },
            {
                text: "Khi AI đưa ra một lời giải bài tập hoặc một đoạn phân tích, bạn thường làm gì tiếp theo?",
                options: [
                    ["Đọc kỹ từng bước lập luận để hiểu bản chất rồi mới ghi chép.", 1],
                    ["Xem qua cách làm và tự giải lại một ý tương tự để chắc chắn mình hiểu.", 2],
                    ["Chép vào vở hoặc lưu lại là chính, chỉ đọc lướt qua cho có.", 3],
                    ["Chép ngay vào vở/bài làm mà không cần tìm hiểu tại sao ra kết quả đó.", 4]
                ]
            },
            {
                text: "Bạn dùng AI cho những việc nhỏ nhặt, đơn giản hằng ngày ở mức nào?",
                options: [
                    ["Hầu như không dùng cho việc đơn giản; những việc đó mình tự làm nhanh hơn.", 1],
                    ["Chỉ dùng thỉnh thoảng khi đang bận hoặc muốn đổi cách diễn đạt một câu ngắn.", 2],
                    ["Khá thường xuyên, kể cả tóm tắt đoạn ngắn, viết tin nhắn hay tính toán cơ bản.", 3],
                    ["Gần như việc gì cũng nhờ AI, kể cả những thao tác rất nhỏ.", 4]
                ]
            },
            {
                text: "Nếu mất kết nối mạng hoặc công cụ AI bị gián đoạn ngay lúc đang làm bài, điều gì xảy ra với bạn?",
                options: [
                    ["Vẫn tiếp tục làm bài bình thường theo kế hoạch đã đặt ra.", 1],
                    ["Hơi bất tiện nếu đang cần tra cứu thêm, nhưng vẫn hoàn thành được bài.", 2],
                    ["Bị gián đoạn đáng kể và mất thêm nhiều thời gian để tự xoay xở lại.", 3],
                    ["Gần như đứng hình, không biết bắt đầu tiếp tục từ đâu.", 4]
                ]
            },
            {
                text: "Bạn cảm nhận thế nào về việc tự suy nghĩ, tự lập luận khi đã quen có AI hỗ trợ?",
                options: [
                    ["Tự suy nghĩ vẫn là phần thú vị và giúp mình nhớ lâu nhất.", 1],
                    ["Đôi khi thấy hơi mất công lúc đầu, nhưng làm xong vẫn thấy có giá trị.", 2],
                    ["Dễ thấy ngại suy nghĩ sâu nếu việc đó AI có thể làm nhanh hơn.", 3],
                    ["Thấy tự động não suy nghĩ khá mệt và mất thời gian khi đã có AI làm hộ.", 4]
                ]
            },
            {
                text: "Khi nhìn lại điểm số và kết quả học tập hiện tại, bạn thấy chúng phản ánh điều gì?",
                options: [
                    ["Chủ yếu phản ánh nỗ lực và năng lực thật của bản thân mình.", 1],
                    ["Phản ánh năng lực của mình là chính, có một phần hỗ trợ từ công cụ.", 2],
                    ["Có sự đóng góp lớn của AI trong việc hoàn thiện bài vở và ôn tập.", 3],
                    ["Phản ánh khả năng dùng AI làm bài nhiều hơn là năng lực tự thân của mình.", 4]
                ]
            }
        ],
        levels: [
            {
                min: 10, max: 17,
                name: "Tự chủ cao / Ít phụ thuộc",
                description: "Học sinh giữ được nhịp tự học và khả năng làm việc độc lập. AI chỉ đóng vai trò công cụ phụ trợ khi cần thiết, ít ảnh hưởng đến năng lực cốt lõi."
            },
            {
                min: 18, max: 29,
                name: "Phụ thuộc mức vừa / Cần lưu ý",
                description: "Học sinh đã quen dùng AI ở nhiều khâu học tập (tìm ý, tóm tắt, làm bài). Một số thói quen tự đọc hoặc tự xoay xở bắt đầu giảm, cần giữ kỷ luật để không lệ thuộc sâu hơn."
            },
            {
                min: 30, max: 40,
                name: "Phụ thuộc cao / Lệ thuộc rõ rệt",
                description: "Học sinh có xu hướng dựa vào AI ngay từ bước đầu và ngại tự xử lý khi thiếu công cụ. Nguy cơ giảm sút khả năng tự học, tư duy độc lập và hổng kiến thức nền nếu không điều chỉnh sớm."
            }
        ]
    }
];

let currentQuestion = 0;
let answers = Array(20).fill(null);

const introScreen = document.getElementById("intro-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function showScreen(screen) {
    introScreen.classList.remove("active");
    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    screen.classList.add("active");
}

function renderQuestion() {
    const setIndex = Math.floor(currentQuestion / 10);
    const questionIndex = currentQuestion % 10;

    const question = survey[setIndex].questions[questionIndex];

    document.getElementById("set-label").textContent =
        `BỘ ${setIndex + 1}`;

    document.getElementById("set-title").textContent =
        survey[setIndex].title;

    document.getElementById("question-count").textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / 20`;

    document.getElementById("question-number").textContent =
        `CÂU HỎI ${String(questionIndex + 1).padStart(2, "0")}`;

    document.getElementById("question-text").textContent =
        question.text;

    document.getElementById("progress-bar").style.width =
        `${((currentQuestion + 1) / 20) * 100}%`;

    const optionsList = document.getElementById("options-list");
    optionsList.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option";

        if (answers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        const letter = ["A", "B", "C", "D"][index];

        const strong = document.createElement("strong");
        strong.textContent = letter;

        const span = document.createElement("span");
        span.textContent = option[0];

        button.appendChild(strong);
        button.appendChild(span);

        button.addEventListener("click", () => {
            answers[currentQuestion] = index;
            renderQuestion();
        });

        optionsList.appendChild(button);
    });

    backBtn.disabled = currentQuestion === 0;

    nextBtn.disabled = answers[currentQuestion] === null;

    nextBtn.textContent =
        currentQuestion === 19 ? "Xem kết quả →" : "Tiếp theo →";
}

function calculateScore(setIndex) {
    let total = 0;

    for (let i = 0; i < 10; i++) {
        const question = survey[setIndex].questions[i];
        const selected = answers[setIndex * 10 + i];

        total += question.options[selected][1];
    }

    return total;
}

function getLevel(setIndex, score) {
    return survey[setIndex].levels.find(
        level => score >= level.min && score <= level.max
    );
}

function showResults() {
    const score1 = calculateScore(0);
    const score2 = calculateScore(1);

    const level1 = getLevel(0, score1);
    const level2 = getLevel(1, score2);

    const resultContent = document.getElementById("result-content");

    resultContent.innerHTML = "";

    [0, 1].forEach(index => {
        const score = index === 0 ? score1 : score2;
        const level = index === 0 ? level1 : level2;

        const card = document.createElement("div");
        card.className = "result-card";

        const heading = document.createElement("h3");
        heading.textContent = survey[index].title;

        const scoreText = document.createElement("div");
        scoreText.className = "result-score";
        scoreText.textContent = `${score}/40 điểm`;

        const levelText = document.createElement("strong");
        levelText.textContent = level.name;

        const description = document.createElement("p");
        description.textContent = level.description;

        card.append(heading, scoreText, levelText, description);
        resultContent.appendChild(card);
    });

    let combined = "";

    if (score1 >= 30 && score2 >= 30) {
        combined = "Bạn vừa có kỳ vọng cao vào AI vừa có mức độ phụ thuộc cao trong thực hành. Cần chú trọng rèn kỹ năng kiểm chứng thông tin và tăng các hoạt động tự làm bài độc lập.";
    } else if (score1 <= 29 && score2 >= 30) {
        combined = "Bạn nhận thức được giới hạn của AI nhưng vẫn sử dụng nhiều vì tiện lợi, áp lực thời gian hoặc ngại suy nghĩ. Có thể rèn thói quen tự làm nháp trước và chia nhỏ nhiệm vụ.";
    } else if (score1 >= 30 && score2 <= 29) {
        combined = "Bạn đánh giá cao tiềm năng của AI nhưng vẫn giữ được thói quen tự xoay xở. Có thể tiếp tục rèn cách sử dụng AI có kiểm soát và đối chiếu nguồn chuẩn.";
    } else {
        combined = "Kết quả của bạn chưa thuộc ba trường hợp kết hợp được mô tả trong tài liệu khảo sát. Hãy xem xét riêng hai mức điểm để hiểu rõ hơn về kỳ vọng và thói quen sử dụng AI.";
    }

    const combinedCard = document.createElement("div");
    combinedCard.className = "result-card";

    const combinedTitle = document.createElement("h3");
    combinedTitle.textContent = "Nhận xét kết hợp";

    const combinedText = document.createElement("p");
    combinedText.textContent = combined;

    combinedCard.append(combinedTitle, combinedText);
    resultContent.appendChild(combinedCard);

    showScreen(resultScreen);
}

startBtn.addEventListener("click", () => {
    currentQuestion = 0;
    showScreen(quizScreen);
    renderQuestion();
});

backBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        renderQuestion();
    }
});

nextBtn.addEventListener("click", () => {
    if (answers[currentQuestion] === null) return;

    if (currentQuestion < 19) {
        currentQuestion++;
        renderQuestion();
    } else {
        showResults();
    }
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    answers = Array(20).fill(null);
    showScreen(introScreen);
});
