/* SPQM Exam Review — Part II (19 Short-Answer Questions) & Part III (8 Essay Questions / 32 Subquestions)
 * Grounded strictly in Lecture_01 through Lecture_14; any minor standard supplement is explicitly marked.
 */
window.SPQM_SHORT_ANSWERS = [
  {
    id: 1,
    topicId: "L01",
    question: "Define a software process.",
    answer: "A defined set of steps or activities used to develop and maintain a software product.",
    keyPointsVi: "Tập hợp các bước/hoạt động được định nghĩa để phát triển và bảo trì sản phẩm phần mềm.",
    source: "Lecture 01 (Slide 3), Lecture 02 (Slide 2), Lecture 04 (Slide 14)"
  },
  {
    id: 2,
    topicId: "L01",
    question: "Name four fundamental software process activities.",
    answer: "1. Requirements analysis\n2. Software design\n3. Implementation (coding)\n4. Software testing / validation (and maintenance)",
    keyPointsVi: "1. Phân tích yêu cầu · 2. Thiết kế phần mềm · 3. Cài đặt (lập trình) · 4. Kiểm thử / xác nhận (và bảo trì).",
    source: "Lecture 04 (Slides 14, 16–17, 26), Lecture 06 (Slide 15)",
    externalNote: "Các hoạt động xuất hiện rải rác trong Lecture 04 (theo Sommerville); cách gom thành đúng 4 hoạt động nền tảng theo chuẩn Kỹ nghệ phần mềm."
  },
  {
    id: 3,
    topicId: "L02",
    question: "State two benefits of software process improvement.",
    answer: "1. Higher product quality with fewer defects and less rework.\n2. Better efficiency, lower cost, and more predictable on-time delivery.",
    keyPointsVi: "1. Tăng chất lượng sản phẩm, giảm lỗi và giảm công làm lại (rework).\n2. Tăng hiệu suất, giảm chi phí và giao hàng đúng hạn hơn.",
    source: "Lecture 01 (Slides 6, 13), Lecture 02 (Slides 6–7, 10), Lecture 03 (Slides 7–10), Lecture 13 (Slide 18)"
  },
  {
    id: 4,
    topicId: "L02",
    question: "Why is a baseline important?",
    answer: "It records current performance before changes so the team can compare \"before and after\" results and verify whether improvements worked.",
    keyPointsVi: "Ghi nhận hiệu suất hiện tại trước khi thay đổi để so sánh \"trước – sau\" và kiểm chứng cải tiến có hiệu quả không.",
    source: "Lecture 04 (Slide 5), Lecture 09 (Slides 16, 19), Lecture 13 (Slides 13, 18–19)"
  },
  {
    id: 5,
    topicId: "L04",
    question: "What does CMMI stand for? State its purpose.",
    answer: "• CMMI: Capability Maturity Model Integration.\n• Purpose: Assess process maturity/capability and guide software and systems process improvement.",
    keyPointsVi: "• CMMI = Capability Maturity Model Integration.\n• Mục đích: Đánh giá năng lực trưởng thành và hướng dẫn cải tiến quy trình phần mềm/hệ thống.",
    source: "Lecture 04 (Slides 21, 23, 29, 33)",
    externalNote: "Slide 21 & 23 nêu 'Capability Maturity Model' và 'integrated capability model (CMMI)'; tên đầy đủ chính thức của SEI là Capability Maturity Model Integration."
  },
  {
    id: 6,
    topicId: "L04",
    question: "List the traditional five CMMI maturity levels in order.",
    answer: "1. Initial\n2. Managed (Repeatable in CMM)\n3. Defined\n4. Quantitatively Managed (Managed in CMM)\n5. Optimizing",
    keyPointsVi: "1. Initial → 2. Managed (CMM: Repeatable) → 3. Defined → 4. Quantitatively Managed (CMM: Managed) → 5. Optimizing.",
    source: "Lecture 04 (Slides 22, 29–30)"
  },
  {
    id: 7,
    topicId: "L05",
    question: "What does ITIL stand for historically? State its purpose.",
    answer: "• ITIL: Information Technology Infrastructure Library.\n• Purpose: Provide best practices for efficient and effective IT Service Management (ITSM).",
    keyPointsVi: "• ITIL = Information Technology Infrastructure Library.\n• Mục đích: Cung cấp bộ thực hành tốt nhất cho Quản trị dịch vụ CNTT (ITSM) hiệu quả.",
    source: "Lecture 05 (Slides 1–3, 10)"
  },
  {
    id: 8,
    topicId: "L05",
    question: "Explain the difference between an incident and a problem.",
    answer: "• Incident: An unplanned service interruption or quality reduction (goal: restore normal service ASAP).\n• Problem: The underlying root cause of one or more incidents (goal: eliminate the cause to prevent recurrence).",
    keyPointsVi: "• Incident (Sự cố): Gián đoạn/giảm chất lượng dịch vụ đột xuất (cần khôi phục nhanh nhất).\n• Problem (Vấn đề): Nguyên nhân gốc gây ra sự cố (cần xử lý tận gốc để tránh lặp lại).",
    source: "Lecture 05 (Slide 6)",
    externalNote: "Slide 6 định nghĩa mục tiêu của Incident Management và Problem Management; phần giải thích phân biệt bản chất Incident vs. Problem bổ sung theo định nghĩa chuẩn ITIL."
  },
  {
    id: 9,
    topicId: "L06",
    question: "What does COBIT stand for historically?",
    answer: "Control Objectives for Information and Related Technology.",
    keyPointsVi: "Control Objectives for Information and Related Technology.",
    source: "Lecture 06 (Slides 1–3, 7)"
  },
  {
    id: 10,
    topicId: "L06",
    question: "Explain the difference between governance and management in COBIT.",
    answer: "• Governance: Evaluates stakeholder needs, sets strategic direction/priorities, and oversees value and risk.\n• Management: Plans, builds, runs, and monitors IT activities to execute governance direction.",
    keyPointsVi: "• Governance (Quản trị): Đánh giá nhu cầu, định hướng chiến lược/ưu tiên và giám sát giá trị, rủi ro.\n• Management (Quản lý): Lập kế hoạch, triển khai, vận hành và theo dõi hoạt động CNTT theo định hướng đó.",
    source: "Lecture 06 (Slides 6, 9, 13–19, 21)"
  },
  {
    id: 11,
    topicId: "L07",
    question: "What does ISO refer to? What is the purpose of the ISO 9000 family?",
    answer: "• ISO: International Organization for Standardization.\n• Purpose of ISO 9000 family: Provide a framework for Quality Management Systems (QMS) to consistently meet customer requirements and continually improve.",
    keyPointsVi: "• ISO = Tổ chức Tiêu chuẩn hóa Quốc tế.\n• Mục đích họ ISO 9000: Cung cấp khuôn khổ Hệ thống quản lý chất lượng (QMS) giúp đáp ứng yêu cầu khách hàng và cải tiến liên tục.",
    source: "Lecture 07 (Slides 2–4, 9–11, 13–14)"
  },
  {
    id: 12,
    topicId: "L07",
    question: "Distinguish ISO 9000 from ISO 9001.",
    answer: "• ISO 9000: QMS fundamentals and vocabulary (not for certification).\n• ISO 9001: Certifiable QMS requirements (the only certifiable standard in the ISO 9000 family).",
    keyPointsVi: "• ISO 9000: Nguyên tắc cơ bản và từ vựng (không dùng chứng nhận).\n• ISO 9001: Các yêu cầu cụ thể cho QMS (tiêu chuẩn duy nhất trong họ ISO 9000 được cấp chứng nhận).",
    source: "Lecture 07 (Slides 9, 14)"
  },
  {
    id: 13,
    topicId: "L08",
    question: "What does Six Sigma mean, and what does DMAIC stand for?",
    answer: "• Six Sigma: A data-driven methodology to reduce defects (≤ 3.4 DPMO) and minimize process variation.\n• DMAIC: Define, Measure, Analyze, Improve, Control.",
    keyPointsVi: "• Six Sigma: Phương pháp dựa trên dữ liệu để giảm lỗi (≤ 3,4 lỗi/1 triệu cơ hội) và giảm biến động quy trình.\n• DMAIC: Define – Measure – Analyze – Improve – Control.",
    source: "Lecture 08 (Slides 3, 5, 8–9, 25)"
  },
  {
    id: 14,
    topicId: "L08",
    question: "Give one example of applying Six Sigma to software development.",
    answer: "Using DMAIC to reduce post-release defects: Define the defect target, Measure current defect density, Analyze root causes (Pareto/Cause & Effect), Improve via code reviews and automated testing, and Control with ongoing defect metrics.",
    keyPointsVi: "Dùng DMAIC giảm lỗi sau phát hành: Define (đặt mục tiêu giảm lỗi) → Measure (đo mật độ lỗi) → Analyze (tìm nguyên nhân gốc bằng Pareto) → Improve (review code & test tự động) → Control (theo dõi chỉ số lỗi liên tục).",
    source: "Lecture 08 (Slides 9–15, 20), Lecture 13 (Slides 15, 17)"
  },
  {
    id: 15,
    topicId: "S01",
    question: "How can a team prioritize process improvement opportunities?",
    answer: "Rank opportunities by business impact vs. implementation effort/risk (ROI), starting with high-impact, easier improvements (\"low-hanging fruit\") aligned with business goals.",
    keyPointsVi: "Xếp hạng theo tác động kinh doanh so với công sức/rủi ro triển khai (ROI), ưu tiên các cơ hội tác động lớn, dễ làm trước (\"low-hanging fruit\") gắn với mục tiêu tổ chức.",
    source: "Lecture 09 (Slide 15), Lecture 08 (Slides 16–17), Lecture 11 (Slides 8–9, 19)"
  },
  {
    id: 16,
    topicId: "S02",
    question: "Identify four elements of a well-defined software process.",
    answer: "1. Activities / tasks\n2. Roles / responsibilities\n3. Inputs (entry criteria)\n4. Outputs / deliverables (exit criteria & validation)",
    keyPointsVi: "1. Hoạt động/tác vụ · 2. Vai trò/trách nhiệm · 3. Đầu vào (điều kiện bắt đầu) · 4. Đầu ra/sản phẩm bàn giao (điều kiện kết thúc & kiểm chứng).",
    source: "Lecture 04 (Slides 14–15), Lecture 10 (Slides 9, 26)"
  },
  {
    id: 17,
    topicId: "S03",
    question: "Describe two methods for assessing a software process.",
    answer: "1. Consultant-led assessment: External experts evaluate processes objectively against best practices.\n2. Self-assessment: The internal team evaluates its own processes using assessment tools/checklists.\n(Evidence is gathered via document reviews and interviews.)",
    keyPointsVi: "1. Đánh giá qua chuyên gia tư vấn (Consultant-led): Khách quan, chuyên sâu.\n2. Tự đánh giá (Self-assessment): Nội bộ tự chấm bằng công cụ/checklist, ít tốn kém.\n(Thu thập bằng chứng qua rà soát tài liệu và phỏng vấn.)",
    source: "Lecture 11 (Slides 11, 18)"
  },
  {
    id: 18,
    topicId: "S04",
    question: "List four components of a process improvement plan.",
    answer: "1. Clear, measurable objectives (SMART-Q)\n2. Specific improvement actions\n3. Assigned owners and resources\n4. Deadlines / milestones and success metrics",
    keyPointsVi: "1. Mục tiêu rõ ràng, đo được (SMART-Q) · 2. Hành động cải tiến cụ thể · 3. Người phụ trách & nguồn lực · 4. Thời hạn & chỉ số đánh giá thành công.",
    source: "Lecture 12 (Slides 5, 7–15), Lecture 08 (Slide 21), Lecture 11 (Slides 10, 19)"
  },
  {
    id: 19,
    topicId: "S05",
    question: "Why should improvement progress be monitored regularly?",
    answer: "To compare actual results against the baseline and target, verify that changes work, detect deviations early for corrective action, and sustain improvements.",
    keyPointsVi: "Để so sánh thực tế với baseline và mục tiêu, kiểm chứng cải tiến có hiệu quả không, phát hiện sớm sai lệch để điều chỉnh và duy trì kết quả.",
    source: "Lecture 13 (Slides 3, 9, 11–13, 18), Lecture 02 (Slides 16–18), Lecture 12 (Slides 15–16)"
  }
];

window.SPQM_ESSAYS = [
  {
    id: 1,
    topicId: "S05",
    relatedTopics: ["L01", "L02", "S02", "S04", "S05"],
    title: "Question 1. Improving software testing",
    titleVi: "Câu 1. Cải tiến kiểm thử phần mềm",
    scenario: "A software team frequently releases applications with defects because testing is inconsistent.",
    scenarioVi: "Một nhóm phần mềm thường xuyên phát hành ứng dụng có lỗi vì việc kiểm thử diễn ra không nhất quán.",
    subquestions: [
      {
        label: "a",
        prompt: "Identify two problems in the current process.",
        promptVi: "Xác định hai vấn đề trong quy trình hiện tại.",
        answer: "1. No standardized testing process or clear entry/exit criteria.\n2. High post-release defects, causing rework and poor quality.",
        answerVi: "1. Thiếu quy trình kiểm thử chuẩn và tiêu chí đầu vào/đầu ra.\n2. Nhiều lỗi lọt ra sau phát hành, gây làm lại (rework) và giảm chất lượng.",
        source: "Lecture 02 (Slides 6–7), Lecture 03 (Slides 7–8), Lecture 04 (Slides 7, 16–17)"
      },
      {
        label: "b",
        prompt: "Suggest two actions to improve testing.",
        promptVi: "Đề xuất hai hành động để cải tiến việc kiểm thử.",
        answer: "1. Standardize the testing process with clear steps, checklists, and release exit criteria (e.g., ETVX).\n2. Add peer reviews, repeatable regression tests, and team training.",
        answerVi: "1. Chuẩn hóa quy trình kiểm thử với các bước, checklist và tiêu chí xuất xưởng (ETVX).\n2. Áp dụng review chéo, kiểm thử hồi quy lặp lại và đào tạo nhóm.",
        source: "Lecture 04 (Slides 16–18), Lecture 10 (Slides 26–33), Lecture 09 (Slide 8)"
      },
      {
        label: "c",
        prompt: "Identify who should be responsible for these actions.",
        promptVi: "Xác định ai nên chịu trách nhiệm cho các hành động này.",
        answer: "• QA/Test Engineers & Developers (\"process doers\"): Execute standard tests and reviews.\n• Project Manager / QA Lead: Approve standards, enforce exit criteria, and provide training/tools.",
        answerVi: "• QA/Tester & Lập trình viên: Thực thi kiểm thử chuẩn và review.\n• Quản lý dự án / Trưởng nhóm QA: Phê duyệt chuẩn, cấp nguồn lực và kiểm soát phát hành.",
        source: "Lecture 04 (Slides 15–16), Lecture 12 (Slide 5), Lecture 09 (Slide 9)"
      },
      {
        label: "d",
        prompt: "Suggest two metrics to evaluate improvement.",
        promptVi: "Đề xuất hai chỉ số (metrics) để đánh giá mức độ cải tiến.",
        answer: "1. Post-release defect density (defects/KLOC) or escaped defect percentage.\n2. Number of defects caught before release (or rework effort).",
        answerVi: "1. Mật độ lỗi sau phát hành (defects/KLOC) hoặc tỷ lệ lỗi lọt ra sau phát hành.\n2. Số lỗi phát hiện trước phát hành (hoặc công sức sửa lỗi/rework).",
        source: "Lecture 13 (Slides 5, 15, 17), Lecture 04 (Slide 11)"
      }
    ]
  },
  {
    id: 2,
    topicId: "L05",
    relatedTopics: ["L05"],
    title: "Question 2. Improving IT service quality",
    titleVi: "Câu 2. Cải tiến chất lượng dịch vụ CNTT",
    scenario: "An IT support team receives repeated reports of slow system performance and service interruptions.",
    scenarioVi: "Một đội hỗ trợ CNTT liên tục nhận được các báo cáo về hệ thống chạy chậm và gián đoạn dịch vụ.",
    subquestions: [
      {
        label: "a",
        prompt: "Explain what an incident is and give an example from the scenario.",
        promptVi: "Giải thích sự cố (incident) là gì và nêu một ví dụ từ tình huống trên.",
        answer: "• Incident: An unplanned service interruption or drop in service quality.\n• Example: A user reports a sudden service outage or slow system performance.",
        answerVi: "• Incident (Sự cố): Gián đoạn ngoài kế hoạch hoặc suy giảm chất lượng dịch vụ.\n• Ví dụ: Báo cáo hệ thống bị gián đoạn hoặc chạy chậm bất thường.",
        source: "Lecture 05 (Slide 6)",
        externalNote: "Định nghĩa bản chất 'unplanned interruption / reduction in quality' bổ sung theo chuẩn ITIL đi kèm mục tiêu Incident Management ở Slide 6."
      },
      {
        label: "b",
        prompt: "Explain what a problem is in ITIL.",
        promptVi: "Giải thích vấn đề (problem) là gì trong ITIL.",
        answer: "A problem is the underlying root cause (IT infrastructure error) behind one or more incidents, managed to prevent recurrence.",
        answerVi: "Problem (Vấn đề) là nguyên nhân gốc rễ (lỗi hạ tầng CNTT) gây ra một hoặc nhiều sự cố, cần xử lý để tránh lặp lại.",
        source: "Lecture 05 (Slide 6)"
      },
      {
        label: "c",
        prompt: "Suggest two actions to improve the support process.",
        promptVi: "Đề xuất hai hành động để cải tiến quy trình hỗ trợ.",
        answer: "1. Standardize Service Desk & Incident Management to log, prioritize, and restore service quickly.\n2. Use Problem Management (with Capacity/Availability Management) to find root causes and apply permanent fixes.",
        answerVi: "1. Chuẩn hóa Service Desk & Incident Management để tiếp nhận, ưu tiên và khôi phục nhanh.\n2. Áp dụng Problem Management (cùng Capacity/Availability) để tìm nguyên nhân gốc và sửa triệt để.",
        source: "Lecture 05 (Slides 6–8, 18)"
      },
      {
        label: "d",
        prompt: "Suggest two measures to monitor service quality.",
        promptVi: "Đề xuất hai thước đo (measures) để giám sát chất lượng dịch vụ.",
        answer: "1. Mean Time to Restore Service (MTRS) / average incident resolution time (or SLA compliance rate).\n2. System availability (uptime %) or number of recurring incidents per month.",
        answerVi: "1. Thời gian khôi phục dịch vụ trung bình (MTRS) hoặc tỷ lệ đạt SLA.\n2. Tỷ lệ sẵn sàng (uptime %) hoặc số sự cố lặp lại mỗi tháng.",
        source: "Lecture 05 (Slides 8, 19)"
      }
    ]
  },
  {
    id: 3,
    topicId: "S01",
    relatedTopics: ["S01", "S02", "S03", "S04", "S05"],
    title: "Question 3. Applying the five improvement steps",
    titleVi: "Câu 3. Áp dụng năm bước cải tiến quy trình",
    scenario: "A software team often delivers projects late because tasks are unclear and progress is not monitored.",
    scenarioVi: "Một nhóm phần mềm thường giao dự án trễ hạn vì công việc không rõ ràng và tiến độ không được theo dõi.",
    subquestions: [
      {
        label: "a",
        prompt: "For Step 1, identify two issues and select one priority.",
        promptVi: "Ở Bước 1, xác định hai vấn đề và chọn một vấn đề ưu tiên.",
        answer: "• Two issues: (1) Unclear tasks/ownership; (2) No progress monitoring.\n• Priority: Clarify tasks first (high impact, \"low-hanging fruit\"), because progress cannot be tracked until tasks and deadlines are clearly defined.",
        answerVi: "• 2 vấn đề: (1) Đầu việc/trách nhiệm không rõ; (2) Không theo dõi tiến độ.\n• Ưu tiên: Làm rõ đầu việc trước (\"low-hanging fruit\"), vì phải rõ việc mới theo dõi tiến độ được.",
        source: "Lecture 09 (Slide 15), Lecture 04 (Slide 10), Lecture 08 (Slides 16–17)"
      },
      {
        label: "b",
        prompt: "For Step 2, describe a simple improved task management process.",
        promptVi: "Ở Bước 2, mô tả một quy trình quản lý công việc đơn giản đã được cải tiến.",
        answer: "Using ETVX:\n• Entry: Approved requirements and schedule.\n• Tasks: Break into clear tasks, assign one owner, estimate effort, and track status on a shared board.\n• Validation: Team lead verifies output and checks actual vs. planned progress.\n• Exit: Sign off deliverable and log actual completion time.",
        answerVi: "Theo ETVX: Entry (yêu cầu & lịch trình) → Tasks (chia việc rõ, gán 1 người làm, cập nhật bảng tiến độ) → Validation (duyệt kết quả & so thực tế vs kế hoạch) → Exit (nghiệm thu & lưu thời gian thực tế).",
        source: "Lecture 10 (Slides 4, 26–33), Lecture 04 (Slides 14–15)"
      },
      {
        label: "c",
        prompt: "For Steps 3 and 4, explain how to assess the current process and propose two improvement actions.",
        promptVi: "Ở Bước 3 và Bước 4, giải thích cách đánh giá quy trình hiện tại và đề xuất hai hành động cải tiến.",
        answer: "• Step 3 (Assess): Review past project schedules/records and interview team members to identify gaps.\n• Step 4 (Improvement Plan — 2 actions):\n  1. Standardize task templates (scope, owner, due date) for all tasks within 30 days.\n  2. Hold weekly actual-vs-plan progress reviews with corrective actions for delays.",
        answerVi: "• Bước 3 (Đánh giá): Rà soát hồ sơ/lịch trình dự án cũ và phỏng vấn nhóm để tìm điểm yếu.\n• Bước 4 (Kế hoạch — 2 hành động): (1) Chuẩn hóa mẫu đầu việc (phạm vi, người làm, hạn chót) trong 30 ngày; (2) Rà soát tiến độ hằng tuần và khắc phục ngay khi trễ.",
        source: "Lecture 11 (Slides 18–19), Lecture 12 (Slides 7–15), Lecture 04 (Slide 30)"
      },
      {
        label: "d",
        prompt: "For Step 5, suggest two metrics to measure improvement.",
        promptVi: "Ở Bước 5, đề xuất hai chỉ số (metrics) để đo lường sự cải tiến.",
        answer: "1. On-Time Delivery (OTD) / schedule conformance rate.\n2. Schedule variance (or duration estimation accuracy).",
        answerVi: "1. Tỷ lệ giao hàng đúng hạn (On-Time Delivery / Schedule conformance).\n2. Độ lệch tiến độ (Schedule variance) hoặc độ chính xác ước lượng thời gian.",
        source: "Lecture 13 (Slides 5, 15, 23), Lecture 08 (Slide 21)"
      }
    ]
  },
  {
    id: 4,
    topicId: "L04",
    relatedTopics: ["L04"],
    title: "Question 4. CMMI – Improving process maturity",
    titleVi: "Câu 4. CMMI – Cải tiến mức độ trưởng thành của quy trình",
    scenario: "A software company has no standard development process. Each team works differently, and project deadlines are often missed.",
    scenarioVi: "Một công ty phần mềm không có quy trình phát triển chuẩn. Mỗi nhóm làm một kiểu và thường xuyên trễ hạn dự án.",
    subquestions: [
      {
        label: "a",
        prompt: "What does CMMI stand for?",
        promptVi: "CMMI là viết tắt của cụm từ gì?",
        answer: "Capability Maturity Model Integration.",
        answerVi: "Capability Maturity Model Integration.",
        source: "Lecture 04 (Slides 21, 23)"
      },
      {
        label: "b",
        prompt: "What is the main purpose of CMMI?",
        promptVi: "Mục đích chính của CMMI là gì?",
        answer: "Assess an organization's process maturity/capability and guide systematic software and systems process improvement.",
        answerVi: "Đánh giá năng lực trưởng thành và hướng dẫn cải tiến quy trình phần mềm/hệ thống bài bản.",
        source: "Lecture 04 (Slides 21, 23–24, 33)"
      },
      {
        label: "c",
        prompt: "Name the five CMMI maturity levels (Levels 1–5).",
        promptVi: "Kể tên năm mức độ trưởng thành của CMMI (Mức 1–5).",
        answer: "1. Initial\n2. Managed (Repeatable in CMM)\n3. Defined\n4. Quantitatively Managed (Managed in CMM)\n5. Optimizing",
        answerVi: "1. Initial → 2. Managed (CMM: Repeatable) → 3. Defined → 4. Quantitatively Managed (CMM: Managed) → 5. Optimizing.",
        source: "Lecture 04 (Slides 22, 29–30)"
      },
      {
        label: "d",
        prompt: "Suggest two actions to improve the company’s software process.",
        promptVi: "Đề xuất hai hành động để cải tiến quy trình phần mềm của công ty.",
        answer: "1. Apply Level 2 (Managed) practices: Project Planning and Project Monitoring & Control to meet deadlines.\n2. Establish Level 3 (Defined) standard processes: Create an organization-wide standard development process with team training.",
        answerVi: "1. Áp dụng Mức 2 (Managed): Lập kế hoạch dự án và Theo dõi/Kiểm soát tiến độ để giữ hạn chót.\n2. Thiết lập Mức 3 (Defined): Ban hành quy trình phát triển chuẩn toàn công ty kèm đào tạo thống nhất.",
        source: "Lecture 04 (Slides 25, 27, 29–30)"
      }
    ]
  },
  {
    id: 5,
    topicId: "L05",
    relatedTopics: ["L05"],
    title: "Question 5. ITIL – Managing IT services",
    titleVi: "Câu 5. ITIL – Quản trị dịch vụ CNTT",
    scenario: "Students cannot access an online learning system. The IT support team receives many requests about the same issue.",
    scenarioVi: "Sinh viên không thể truy cập hệ thống học trực tuyến. Đội hỗ trợ CNTT nhận được rất nhiều yêu cầu về cùng một sự cố này.",
    subquestions: [
      {
        label: "a",
        prompt: "What does ITIL stand for?",
        promptVi: "ITIL là viết tắt của cụm từ gì?",
        answer: "Information Technology Infrastructure Library.",
        answerVi: "Information Technology Infrastructure Library.",
        source: "Lecture 05 (Slides 1–2)"
      },
      {
        label: "b",
        prompt: "What is the purpose of incident management?",
        promptVi: "Mục đích của quản lý sự cố (incident management) là gì?",
        answer: "Restore normal IT service operations as quickly as possible and minimize business/user impact.",
        answerVi: "Khôi phục dịch vụ CNTT bình thường nhanh nhất có thể và giảm thiểu ảnh hưởng tới người dùng.",
        source: "Lecture 05 (Slide 6)"
      },
      {
        label: "c",
        prompt: "Suggest two actions the support team should take.",
        promptVi: "Đề xuất hai hành động đội hỗ trợ nên thực hiện.",
        answer: "1. Incident Management (Service Desk): Group duplicate student tickets into one major incident, notify users, and restore access quickly.\n2. Problem & Change Management: Investigate the root cause of the outage and deploy an authorized permanent fix.",
        answerVi: "1. Incident Management: Gom các báo lỗi trùng thành một sự cố lớn, thông báo sinh viên và khôi phục truy cập nhanh.\n2. Problem & Change Management: Tìm nguyên nhân gốc và sửa triệt để có kiểm soát.",
        source: "Lecture 05 (Slides 6–7, 18)"
      },
      {
        label: "d",
        prompt: "Suggest one metric to evaluate incident management.",
        promptVi: "Đề xuất một chỉ số (metric) để đánh giá việc quản lý sự cố.",
        answer: "Mean Time to Restore Service (MTRS) / average incident resolution time (or % of incidents resolved within SLA).",
        answerVi: "Thời gian khôi phục dịch vụ trung bình (MTRS) hoặc tỷ lệ sự cố xử lý đúng hạn SLA.",
        source: "Lecture 05 (Slides 8, 19)"
      }
    ]
  },
  {
    id: 6,
    topicId: "L06",
    relatedTopics: ["L06"],
    title: "Question 6. COBIT – IT governance and management",
    titleVi: "Câu 6. COBIT – Quản trị và quản lý CNTT",
    scenario: "A company has unclear IT responsibilities and employees sometimes access confidential data without permission.",
    scenarioVi: "Một công ty có trách nhiệm CNTT không rõ ràng và nhân viên đôi khi truy cập dữ liệu mật mà không được phép.",
    subquestions: [
      {
        label: "a",
        prompt: "What does COBIT stand for?",
        promptVi: "COBIT là viết tắt của cụm từ gì?",
        answer: "Control Objectives for Information and Related Technology.",
        answerVi: "Control Objectives for Information and Related Technology.",
        source: "Lecture 06 (Slides 1–2, 7)"
      },
      {
        label: "b",
        prompt: "What is the main purpose of COBIT?",
        promptVi: "Mục đích chính của COBIT là gì?",
        answer: "Provide a framework of good practices and control objectives for IT governance, management, risk control, and auditing so IT supports business goals.",
        answerVi: "Cung cấp khuôn khổ thực hành tốt và mục tiêu kiểm soát cho quản trị, quản lý, kiểm soát rủi ro và kiểm toán CNTT gắn với mục tiêu kinh doanh.",
        source: "Lecture 06 (Slides 4, 7, 19)"
      },
      {
        label: "c",
        prompt: "Explain one difference between IT governance and IT management.",
        promptVi: "Giải thích một điểm khác biệt giữa quản trị CNTT (IT governance) và quản lý CNTT (IT management).",
        answer: "Governance evaluates stakeholder needs, sets direction, and oversees value/risk at the executive level; Management plans, builds, runs, and monitors daily IT operations to follow that direction.",
        answerVi: "Governance (cấp lãnh đạo) định hướng chiến lược và giám sát giá trị/rủi ro; Management lập kế hoạch, triển khai, vận hành và theo dõi hoạt động CNTT hằng ngày.",
        source: "Lecture 06 (Slides 6, 13–19)"
      },
      {
        label: "d",
        prompt: "Suggest two controls to address the company’s problems.",
        promptVi: "Đề xuất hai biện pháp kiểm soát để giải quyết các vấn đề của công ty.",
        answer: "1. Role & responsibility control (PO4): Clearly define and communicate IT roles and accountability.\n2. Access security control (DS5): Require authorization before granting access, enforce role-based permissions, and audit access logs.",
        answerVi: "1. Kiểm soát vai trò & trách nhiệm (PO4): Phân định rõ trách nhiệm và quyền hạn CNTT.\n2. Kiểm soát truy cập & bảo mật (DS5): Yêu cầu phê duyệt cấp quyền, phân quyền theo vai trò và kiểm tra nhật ký truy cập.",
        source: "Lecture 06 (Slides 11, 22)"
      }
    ]
  },
  {
    id: 7,
    topicId: "L07",
    relatedTopics: ["L07"],
    title: "Question 7. ISO 9000 – Quality management",
    titleVi: "Câu 7. ISO 9000 – Quản lý chất lượng",
    scenario: "A software company receives customer complaints because its products do not consistently meet requirements.",
    scenarioVi: "Một công ty phần mềm nhận nhiều phàn nàn từ khách hàng vì sản phẩm không đáp ứng yêu cầu một cách nhất quán.",
    subquestions: [
      {
        label: "a",
        prompt: "What is the main purpose of the ISO 9000 family?",
        promptVi: "Mục đích chính của họ tiêu chuẩn ISO 9000 là gì?",
        answer: "Define the framework for an effective Quality Management System (QMS) so organizations consistently meet customer requirements and continually improve.",
        answerVi: "Thiết lập khuôn khổ Hệ thống quản lý chất lượng (QMS) giúp đáp ứng nhất quán yêu cầu khách hàng và cải tiến liên tục.",
        source: "Lecture 07 (Slides 2–4, 9, 13–14)"
      },
      {
        label: "b",
        prompt: "What is the difference between ISO 9000 and ISO 9001?",
        promptVi: "Sự khác biệt giữa ISO 9000 và ISO 9001 là gì?",
        answer: "ISO 9000 covers QMS fundamentals and vocabulary (not certifiable); ISO 9001 specifies certifiable QMS requirements (the only certifiable standard in the family).",
        answerVi: "ISO 9000 nêu nguyên tắc & từ vựng (không cấp chứng nhận); ISO 9001 quy định yêu cầu cụ thể cho QMS (chuẩn duy nhất dùng để chứng nhận).",
        source: "Lecture 07 (Slides 9, 14)"
      },
      {
        label: "c",
        prompt: "Suggest two actions to improve product quality.",
        promptVi: "Đề xuất hai hành động để cải tiến chất lượng sản phẩm.",
        answer: "1. Enforce Process Control, requirements/design reviews, and pre-release inspection & testing.\n2. Conduct Internal Quality Audits and Corrective Action to eliminate root causes of defects and complaints.",
        answerVi: "1. Áp dụng kiểm soát quy trình (Process Control), rà soát yêu cầu và kiểm tra/kiểm thử trước phát hành.\n2. Thực hiện đánh giá chất lượng nội bộ (Internal Audit) và hành động khắc phục (Corrective Action) để xử lý tận gốc lỗi.",
        source: "Lecture 07 (Slides 15–17)"
      },
      {
        label: "d",
        prompt: "Suggest one way to measure customer satisfaction.",
        promptVi: "Đề xuất một cách để đo lường sự hài lòng của khách hàng.",
        answer: "Customer satisfaction surveys/scores (e.g., Customer Satisfaction Index) or tracking the number of customer complaints over time.",
        answerVi: "Khảo sát/chỉ số hài lòng khách hàng (Customer Satisfaction Index) hoặc theo dõi số lượng khiếu nại theo thời gian.",
        source: "Lecture 07 (Slide 9), Lecture 08 (Slide 22), Lecture 12 (Slide 16), Lecture 03 (Slide 8)"
      }
    ]
  },
  {
    id: 8,
    topicId: "L08",
    relatedTopics: ["L08", "S05"],
    title: "Question 8. Six Sigma – Reducing software defects",
    titleVi: "Câu 8. Six Sigma – Giảm lỗi phần mềm",
    scenario: "A software team finds many defects in its releases and wants to reduce the number of defects.",
    scenarioVi: "Một nhóm phần mềm phát hiện nhiều lỗi trong các bản phát hành và muốn giảm số lượng lỗi.",
    subquestions: [
      {
        label: "a",
        prompt: "What is the main goal of Six Sigma?",
        promptVi: "Mục tiêu chính của Six Sigma là gì?",
        answer: "Reduce defects (targeting ≤ 3.4 DPMO) and minimize process variation using data-driven decisions.",
        answerVi: "Giảm lỗi (hướng tới ≤ 3,4 lỗi/1 triệu cơ hội) và giảm biến động quy trình dựa trên dữ liệu.",
        source: "Lecture 08 (Slides 3, 5, 8, 25)"
      },
      {
        label: "b",
        prompt: "What does DMAIC stand for?",
        promptVi: "DMAIC là viết tắt của cụm từ gì?",
        answer: "Define, Measure, Analyze, Improve, Control.",
        answerVi: "Define – Measure – Analyze – Improve – Control.",
        source: "Lecture 08 (Slide 9)"
      },
      {
        label: "c",
        prompt: "Give one example of an action in the Analyze phase and one in the Improve phase.",
        promptVi: "Nêu một ví dụ hành động ở giai đoạn Analyze (Phân tích) và một hành động ở giai đoạn Improve (Cải tiến).",
        answer: "• Analyze: Use a Pareto chart and Cause-and-Effect diagram (or FMEA) to identify root causes of release defects.\n• Improve: Introduce mandatory peer code reviews and automated regression testing to fix those causes.",
        answerVi: "• Analyze: Dùng biểu đồ Pareto và nhân quả (Cause & Effect / FMEA) tìm nguyên nhân gốc gây lỗi.\n• Improve: Áp dụng review code bắt buộc và kiểm thử hồi quy tự động để khắc phục.",
        source: "Lecture 08 (Slides 10, 13–14)"
      },
      {
        label: "d",
        prompt: "Suggest one metric to check whether defects have decreased.",
        promptVi: "Đề xuất một chỉ số (metric) để kiểm tra xem lỗi đã giảm hay chưa.",
        answer: "Defect density (defects per KLOC), escaped defect percentage, or DPMO / Sigma level compared with the baseline.",
        answerVi: "Mật độ lỗi (defects/KLOC), tỷ lệ lỗi lọt sau phát hành hoặc DPMO / mức Sigma so với baseline.",
        source: "Lecture 08 (Slide 8), Lecture 13 (Slides 15, 17)"
      }
    ]
  }
];
