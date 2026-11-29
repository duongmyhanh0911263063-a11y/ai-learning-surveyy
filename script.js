const stages = [
  {
    title: "KỲ VỌNG VÀO AI",
    questions: [
      {
        q: "Khi gặp một bài tập khó hoặc chưa từng thấy dạng, bạn tin tưởng khả năng của AI ở mức nào?",
        options: [
          ["AI có thể gợi ý hướng làm, nhưng mình vẫn phải tự kiểm tra và chịu trách nhiệm về kết quả.", 2],
          ["AI là công cụ tham khảo tốt, dù đôi khi giải sai hoặc đi lạc đề.", 1],
          ["AI giải được hầu hết bài khó, mình chỉ cần đọc lướt cho hiểu là nộp được.", 3],
          ["AI gần như chắc chắn giải đúng, không cần kiểm tra lại vẫn yên tâm.", 4]
        ]
      },
      {
        q: "Theo bạn, AI tác động thế nào đến điểm số và kết quả học tập của bản thân?",
        options: [
          ["Giúp mình tiết kiệm thời gian tìm tài liệu, còn điểm cao hay thấp vẫn do mình tự học.", 2],
          ["Chỉ hỗ trợ một phần nhỏ, mình vẫn thấy tự học truyền thống đáng tin cậy hơn.", 1],
          ["Là yếu tố then chốt giúp mình cải thiện điểm số nhanh hơn so với tự xoay xở.", 3],
          ["Quyết định phần lớn điểm số tốt của mình; thiếu AI thì rất khó giữ phong độ.", 4]
        ]
      },
      {
        q: "Bạn kỳ vọng ra sao về vai trò của AI so với thầy cô giáo trên lớp?",
        options: [
          ["AI chỉ bổ trợ ngoài giờ học, không thể thay thế việc giảng dạy và dẫn dắt của thầy cô.", 1],
          ["AI giải thích nhanh gọn một số ý, nhưng thầy cô vẫn hiểu sâu chương trình và cách học của mình hơn.", 2],
          ["Nhiều thắc mắc mình hỏi AI còn dễ hiểu và nhanh hơn hỏi trực tiếp trên lớp.", 3],
          ["Dần dần AI có thể thay thế phần lớn vai trò giải đáp của giáo viên.", 4]
        ]
      },
      {
        q: "Bạn đánh giá thế nào về độ chính xác và chiều sâu của câu trả lời do AI tạo ra?",
        options: [
          ["AI hay bịa thông tin hoặc trả lời chung chung, cần đối chiếu kỹ với sách vở.", 1],
          ["Khá ổn cho các ý tưởng ban đầu, nhưng bài sâu hoặc đặc thù vẫn dễ thiếu chính xác.", 2],
          ["Thường khá chuẩn xác, chỉ thỉnh thoảng cần chỉnh sửa nhẹ cho hợp đề.", 3],
          ["Rất đáng tin cậy, hiếm khi sai những điều cốt lõi.", 4]
        ]
      },
      {
        q: "Khi đứng trước một quyết định học tập (chọn cách ôn thi, chia thời gian, lập kế hoạch), bạn tin phương án nào hơn?",
        options: [
          ["Tự cân nhắc dựa trên sức học và lịch trình thực tế của bản thân, có thể tham khảo thêm.", 1],
          ["Tự lên kế hoạch trước rồi nhờ AI góp ý thêm cho chặt chẽ.", 2],
          ["Phương án AI gợi ý thường khoa học và tối ưu hơn cách mình tự nghĩ.", 3],
          ["Tin tưởng phương án của AI hơn hẳn vì AI phân tích được nhiều góc nhìn.", 4]
        ]
      },
      {
        q: "Bạn nghĩ sao về tương lai của học sinh ít dùng hoặc không dùng AI trong học tập và thi cử?",
        options: [
          ["Vẫn học tốt bình thường nếu có phương pháp tư duy và nền tảng kiến thức vững.", 1],
          ["Có thể chậm hơn một chút ở khâu tìm kiếm thông tin, nhưng không bị bỏ lại phía sau.", 2],
          ["Dễ gặp bất lợi khi làm việc nhóm hoặc xử lý khối lượng thông tin lớn.", 3],
          ["Chắc chắn bị tụt hậu rõ rệt cả trong kỳ thi lẫn công việc sau này.", 4]
        ]
      },
      {
        q: "Khi căng thẳng, áp lực học tập hoặc chán nản, bạn kỳ vọng AI hỗ trợ tinh thần thế nào?",
        options: [
          ["Mình thích chia sẻ với người thân, bạn bè hoặc tự giải tỏa hơn là tâm sự với AI.", 1],
          ["AI chỉ giúp sắp xếp lại đầu việc cho đỡ rối chứ không thay được sự thấu hiểu thật sự.", 2],
          ["Trò chuyện với AI giúp mình bình tĩnh lại nhanh vì không bị phán xét.", 3],
          ["AI hiểu tâm lý và đưa ra lời động viên hợp lý hơn nhiều người xung quanh.", 4]
        ]
      },
      {
        q: "Theo bạn, giữa \"kỹ năng ra lệnh (prompt) cho AI\" và \"nền tảng kiến thức của bản thân\", yếu tố nào quan trọng hơn?",
        options: [
          ["Kiến thức nền tảng quan trọng hơn hẳn; không có kiến thức thì không đánh giá được AI đúng hay sai.", 1],
          ["Cả hai đều cần thiết, nhưng kiến thức nền vẫn là gốc để làm chủ công cụ.", 2],
          ["Kỹ năng đặt câu hỏi cho AI ngày càng quan trọng không kém việc ghi nhớ kiến thức.", 3],
          ["Biết cách ra lệnh cho AI hiệu quả quan trọng hơn việc tự nhớ nhiều kiến thức trong đầu.", 4]
        ]
      },
      {
        q: "Mỗi khi mở một công cụ AI để hỗ trợ học tập, tâm thế ban đầu của bạn thường là gì?",
        options: [
          ["Coi đây là một nguồn gợi ý để thử nghiệm và kiểm chứng.", 1],
          ["Tìm một vài ý tưởng hoặc giải thích ngắn gọn cho đỡ mất công tìm kiếm.", 2],
          ["Mong nhận được câu trả lời sát đề để tiết kiệm thời gian làm bài.", 3],
          ["Mặc định rằng công cụ sẽ đưa ra đáp án chuẩn chỉnh ngay từ lần đầu.", 4]
        ]
      },
      {
        q: "Bạn nhìn nhận AI như thế nào trong mối quan hệ với tư duy độc lập của học sinh?",
        options: [
          ["Tư duy phản biện và khả năng tự lập luận của con người là thứ AI không thể thay thế.", 1],
          ["AI chỉ là công cụ hỗ trợ thao tác, còn tư duy chính vẫn phải do người học quyết định.", 2],
          ["Nếu biết tận dụng, AI giúp mở rộng tư duy nhanh hơn cách làm thủ công.", 3],
          ["AI có thể làm thay phần lớn khâu phân tích và tổng hợp cho người học.", 4]
        ]
      }
    ]
  },
  {
    title: "PHỤ THUỘC VÀO AI",
    questions: [
      {
        q: "Khi nhận một bài tập về nhà hoặc bài tự luyện, phản xạ đầu tiên của bạn là gì?",
        options: [
          ["Đọc đề và tự suy nghĩ cách làm trước; chỉ tìm kiếm khi thật sự bí.", 1],
          ["Tự làm thử một đoạn hoặc vạch ý chính, sau đó mới nhờ AI hỗ trợ thêm.", 2],
          ["Mở AI lên hỏi hướng làm ngay từ đầu để đỡ mất thời gian mò mẫm.", 3],
          ["Gửi thẳng đề bài cho AI để lấy lời giải hoặc bài làm hoàn chỉnh.", 4]
        ]
      },
      {
        q: "Bạn xử lý thế nào với văn bản, lời giải hoặc dàn ý do AI tạo ra khi làm bài nộp?",
        options: [
          ["Chỉ lấy ý tham khảo và tự viết lại hoàn toàn bằng ngôn ngữ của mình.", 1],
          ["Chỉnh sửa lại cấu trúc, thêm dẫn chứng cá nhân và kiểm tra lại nội dung trước khi nộp.", 2],
          ["Sửa vài từ ngữ cho tự nhiên hơn rồi dùng làm bài nộp.", 3],
          ["Sao chép gần như nguyên văn hoặc nộp thẳng vì thấy đã đủ ý.", 4]
        ]
      },
      {
        q: "Bạn cảm thấy thế nào nếu phải làm bài kiểm tra, viết bài hoặc thuyết trình mà không có AI?",
        options: [
          ["Bình thường, vì mình vẫn quen làm việc độc lập từ trước.", 1],
          ["Hơi chậm hơn bình thường một chút ở khâu tìm ý, nhưng vẫn xử lý được.", 2],
          ["Khá lo lắng và mất tự tin, nhất là với những bài dài hoặc khó.", 3],
          ["Rất lúng túng, bế tắc và sợ không hoàn thành nổi bài.", 4]
        ]
      },
      {
        q: "Quy trình làm bài tập của bạn thường diễn ra theo thứ tự nào?",
        options: [
          ["Tự làm nháp hoặc lập dàn ý hoàn chỉnh rồi mới kiểm tra/đối chiếu.", 1],
          ["Tự phác thảo ý chính, dùng AI gợi ý bổ sung rồi tự hoàn thiện.", 2],
          ["Nhờ AI phác thảo trước, sau đó mình tự chỉnh sửa lại theo ý hiểu.", 3],
          ["Để AI làm gần như từ đầu đến cuối, mình chỉ xem qua cho biết.", 4]
        ]
      },
      {
        q: "Thói quen đọc sách giáo khoa, vở ghi hoặc tài liệu tham khảo của bạn thay đổi sao từ khi dùng AI?",
        options: [
          ["Vẫn đọc tài liệu gốc thường xuyên vì cần nắm chắc kiến thức hệ thống.", 1],
          ["Đọc ít hơn một chút ở phần tra cứu, nhưng vẫn đọc kỹ khi ôn tập sâu.", 2],
          ["Giảm rõ rệt; thường nhờ AI tóm tắt thay vì tự đọc dài dòng.", 3],
          ["Hiếm khi mở sách giáo khoa hay tài liệu gốc nếu đã có AI giải đáp.", 4]
        ]
      },
      {
        q: "Khi AI đưa ra một lời giải bài tập hoặc một đoạn phân tích, bạn thường làm gì tiếp theo?",
        options: [
          ["Đọc kỹ từng bước lập luận để hiểu bản chất rồi mới ghi chép.", 1],
          ["Xem qua cách làm và tự giải lại một ý tương tự để chắc chắn mình hiểu.", 2],
          ["Chép vào vở hoặc lưu lại là chính, chỉ đọc lướt qua cho có.", 3],
          ["Chép ngay vào vở/bài làm mà không cần tìm hiểu tại sao ra kết quả đó.", 4]
        ]
      },
      {
        q: "Bạn dùng AI cho những việc nhỏ nhặt, đơn giản hằng ngày ở mức nào?",
        options: [
          ["Hầu như không dùng cho việc đơn giản; những việc đó mình tự làm nhanh hơn.", 1],
          ["Chỉ dùng thỉnh thoảng khi đang bận hoặc muốn đổi cách diễn đạt một câu ngắn.", 2],
          ["Khá thường xuyên, kể cả tóm tắt đoạn ngắn, viết tin nhắn hay tính toán cơ bản.", 3],
          ["Gần như việc gì cũng nhờ AI, kể cả những thao tác rất nhỏ.", 4]
        ]
      },
      {
        q: "Nếu mất kết nối mạng hoặc công cụ AI bị gián đoạn ngay lúc đang làm bài, điều gì xảy ra với bạn?",
        options: [
          ["Vẫn tiếp tục làm bài bình thường theo kế hoạch đã đặt ra.", 1],
          ["Hơi bất tiện nếu đang cần tra cứu thêm, nhưng vẫn hoàn thành được bài.", 2],
          ["Bị gián đoạn đáng kể và mất thêm nhiều thời gian để tự xoay xở lại.", 3],
          ["Gần như đứng hình, không biết bắt đầu tiếp tục từ đâu.", 4]
        ]
      },
      {
        q: "Bạn cảm nhận thế nào về việc tự suy nghĩ, tự lập luận khi đã quen có AI hỗ trợ?",
        options: [
          ["Tự suy nghĩ vẫn là phần thú vị và giúp mình nhớ lâu nhất.", 1],
          ["Đôi khi thấy hơi mất công lúc đầu, nhưng làm xong vẫn thấy có giá trị.", 2],
          ["Dễ thấy ngại suy nghĩ sâu nếu việc đó AI có thể làm nhanh hơn.", 3],
          ["Thấy tự động não suy nghĩ khá mệt và mất thời gian khi đã có AI làm hộ.", 4]
        ]
      },
      {
        q: "Khi nhìn lại điểm số và kết quả học tập hiện tại, bạn thấy chúng phản ánh điều gì?",
        options: [
          ["Chủ yếu phản ánh nỗ lực và năng lực thật của bản thân mình.", 1],
          ["Phản ánh năng lực của mình là chính, có một phần hỗ trợ từ công cụ.", 2],
          ["Có sự đóng góp lớn của AI trong việc hoàn thiện bài vở và ôn tập.", 3],
          ["Phản ánh khả năng dùng AI làm bài nhiều hơn là năng lực tự thân của mình.", 4]
        ]
      }
    ]
  }
];

let currentStage = 0;
let currentQuestion = 0;
let scores = [0, 0];
let xp = 0;
let selected = false;

let audioContext = null;
let musicTimer = null;
let musicPlaying = false;
let musicNote = 0;

const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  $(id).classList.add("active");
}

function playTone(frequency = 520, duration = 0.12, volume = 0.04) {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(volume, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duration
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function startMusic() {
  if (musicPlaying) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) return;

  if (!audioContext) {
    audioContext = new AudioContextClass();
  }

  audioContext.resume();
  musicPlaying = true;

  const melody = [392, 494, 587, 494, 440, 523, 659, 523];

  musicTimer = setInterval(() => {
    if (!musicPlaying) return;
    playTone(melody[musicNote % melody.length], 0.45, 0.012);
    musicNote++;
  }, 650);
}

function stopMusic() {
  musicPlaying = false;

  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

function showXP() {
  const popup = $("xp-float");
  const xpBox = document.querySelector(".xp-box");

  popup.classList.remove("show");
  void popup.offsetWidth;
  popup.classList.add("show");

  xpBox.classList.remove("reward");
  void xpBox.offsetWidth;
  xpBox.classList.add("reward");
}

function startGame() {
  startMusic();

  currentStage = 0;
  currentQuestion = 0;
  scores = [0, 0];
  xp = 0;

  $("xp").textContent = xp;

  showScreen("quiz-screen");
  renderQuestion();
}

function renderQuestion() {
  selected = false;

  const stage = stages[currentStage];
  const question = stage.questions[currentQuestion];
  const totalQuestion = currentStage * 10 + currentQuestion + 1;

  $("mission-number").textContent = `MISSION 0${currentStage + 1}`;
  $("stage-title").textContent = stage.title;
  $("question-count").textContent = `CÂU ${totalQuestion} / 20`;

  $("question-number").textContent =
    `QUESTION ${String(currentQuestion + 1).padStart(2, "0")}`;

  $("question-text").textContent = question.q;

  const percent = totalQuestion / 20 * 100;
  $("progress-fill").style.width = percent + "%";
  $("progress-percent").textContent = Math.round(percent) + "%";

  $("feedback").textContent = "";
  $("next-button").disabled = true;

  $("next-button").textContent =
    totalQuestion === 20 ? "XEM KẾT QUẢ →" : "CÂU TIẾP THEO →";

  const answerContainer = $("answers");
  answerContainer.innerHTML = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = option[0];

    button.appendChild(letter);
    button.appendChild(text);

    button.addEventListener("click", () => {
      selectAnswer(index, button);
    });

    answerContainer.appendChild(button);
  });

  const card = $("question-card");
  card.style.animation = "none";
  void card.offsetWidth;
  card.style.animation = "screenIn .4s ease both";
}

function selectAnswer(index, button) {
  if (selected) return;

  selected = true;

  const question = stages[currentStage].questions[currentQuestion];
  const chosenOption = question.options[index];

  scores[currentStage] += chosenOption[1];

  document.querySelectorAll(".answer-option").forEach(option => {
    option.disabled = true;
  });

  button.classList.add("selected");

  xp += 10;
  $("xp").textContent = xp;

  $("feedback").textContent = "✦ Đã ghi nhận lựa chọn!";
  $("next-button").disabled = false;

  showXP();
  playTone(660, 0.16, 0.05);
}

function nextQuestion() {
  if (!selected) return;

  if (currentQuestion < 9) {
    currentQuestion++;
    renderQuestion();
    return;
  }

  if (currentStage === 0) {
    currentStage = 1;
    currentQuestion = 0;
    renderQuestion();
    return;
  }

  finishGame();
}

function classify(score, stageIndex) {
  if (score <= 17) {
    return stageIndex === 0
      ? {
          name: "Kỳ vọng thấp / Thận trọng",
          description:
            "Học sinh giữ khoảng cách và đánh giá dè dặt khả năng của AI. Có sự cảnh giác cao với sai sót của công nghệ, nhưng đôi khi chưa khai thác hết lợi ích hỗ trợ hợp lý."
        }
      : {
          name: "Tự chủ cao / Ít phụ thuộc",
          description:
            "Học sinh giữ được nhịp tự học và khả năng làm việc độc lập. AI chỉ đóng vai trò công cụ phụ trợ khi cần thiết, ít ảnh hưởng đến năng lực cốt lõi."
        };
  }

  if (score <= 29) {
    return stageIndex === 0
      ? {
          name: "Kỳ vọng thực tế & Cân bằng",
          description:
            "Học sinh hiểu đúng vai trò công cụ của AI: biết tận dụng để tăng tốc độ học nhưng vẫn nhận diện giới hạn và giữ quyền kiểm soát tư duy của bản thân."
        }
      : {
          name: "Phụ thuộc mức vừa / Cần lưu ý",
          description:
            "Học sinh đã quen dùng AI ở nhiều khâu học tập (tìm ý, tóm tắt, làm bài). Một số thói quen tự đọc hoặc tự xoay xở bắt đầu giảm, cần giữ kỷ luật để không lệ thuộc sâu hơn."
        };
  }

  return stageIndex === 0
    ? {
        name: "Kỳ vọng cao / Lý tưởng hóa AI",
        description:
          "Học sinh đặt niềm tin lớn vào độ chính xác và sự \"toàn năng\" của AI. Dễ nảy sinh tâm lý chủ quan, ít kiểm chứng lại kết quả và dễ hụt hẫng khi gặp câu trả lời sai."
      }
    : {
        name: "Phụ thuộc cao / Lệ thuộc rõ rệt",
        description:
          "Học sinh có xu hướng dựa vào AI ngay từ bước đầu và ngại tự xử lý khi thiếu công cụ. Nguy cơ giảm sút khả năng tự học, tư duy độc lập và hổng kiến thức nền nếu không điều chỉnh sớm."
      };
}

function combinedInterpretation(score1, score2) {
  if (score1 >= 30 && score2 >= 30) {
    return "Học sinh vừa tin tưởng mạnh vào AI vừa dựa dẫm nhiều trong thực hành. Cần chú trọng rèn kỹ năng kiểm chứng thông tin và tăng các hoạt động tự làm bài độc lập.";
  }

  if (score1 <= 29 && score2 >= 30) {
    return "Học sinh biết AI có giới hạn nhưng vẫn sử dụng nhiều vì tiện lợi, áp lực thời gian hoặc ngại suy nghĩ. Cần hỗ trợ cách chia nhỏ nhiệm vụ và rèn thói quen tự làm nháp trước.";
  }

  if (score1 >= 30 && score2 <= 29) {
    return "Học sinh đánh giá cao tiềm năng của AI nhưng vẫn giữ được thói quen tự xoay xở. Phù hợp để hướng dẫn cách dùng AI có kiểm soát và đối chiếu nguồn chuẩn.";
  }

  return "Kết quả của bạn chưa thuộc ba nhóm kết hợp được mô tả trong phần hướng dẫn. Hãy xem xét riêng mức kỳ vọng và mức độ phụ thuộc ở từng bộ câu hỏi để hiểu rõ hơn cách mình nhìn nhận và sử dụng AI.";
}

function finishGame() {
  const result1 = classify(scores[0], 0);
  const result2 = classify(scores[1], 1);

  $("final-xp").textContent = xp;

  $("score-one").textContent = scores[0];
  $("score-two").textContent = scores[1];

  $("level-one").textContent = result1.name;
  $("description-one").textContent = result1.description;

  $("level-two").textContent = result2.name;
  $("description-two").textContent = result2.description;

  $("combined-result").textContent =
    combinedInterpretation(scores[0], scores[1]);

  showScreen("result-screen");

  playTone(523, 0.2, 0.05);
  setTimeout(() => playTone(659, 0.2, 0.05), 180);
  setTimeout(() => playTone(784, 0.35, 0.05), 360);
}

function restartGame() {
  stopMusic();
  musicNote = 0;
  showScreen("welcome-screen");
}

$("start-button").addEventListener("click", startGame);
$("next-button").addEventListener("click", nextQuestion);
$("restart-button").addEventListener("click", restartGame);