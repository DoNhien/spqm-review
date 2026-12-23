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
    scenario: "A software team frequently releases applications with defects because testing is inconsistent.",
    scenarioVi: "Một nhóm phần mềm thường xuyên phát hành ứng dụng có lỗi vì việc kiểm thử diễn ra không nhất quán.",
    subquestions: [
      {
        label: "a",
        prompt: "Identify two problems in the current process.",
        answer: "1. Inconsistent, undefined testing process: Testing is performed informally without standardized steps, checklists, or clear entry/exit criteria, so test coverage varies across releases.\n2. High rate of post-release (escaped) defects: Defects are not detected early before release, resulting in costly rework, customer dissatisfaction, and higher Cost of Poor Quality (defects found after release cost 40–1000x more to fix than at requirements).",
        answerVi: "1. Quy trình kiểm thử không chuẩn hóa/tự phát, thiếu các bước và tiêu chí đầu vào/đầu ra rõ ràng.\n2. Tỷ lệ lỗi lọt ra sau phát hành cao, gây tốn kém chi phí sửa lỗi/làm lại (quy tắc 10-to-1 / chi phí chất lượng kém) và giảm hài lòng khách hàng.",
        source: "Lecture 02 (Slides 6–7), Lecture 03 (Slides 7–8), Lecture 04 (Slides 7, 16–17)"
      },
      {
        label: "b",
        prompt: "Suggest two actions to improve testing.",
        answer: "1. Define and standardize a formal testing process (using ETVX or process models): Document clear entry criteria, test data preparation, module/system test execution, regression testing, and release exit criteria/checklists.\n2. Introduce peer reviews and automated/repeatable test harnesses (plus team training): Review test cases and code before release, maintain reusable regression tests, and train developers and testers to follow the standard process consistently.",
        answerVi: "1. Chuẩn hóa quy trình kiểm thử (theo ETVX / quy trình kiểm thử chuẩn): quy định rõ điều kiện đầu vào, chuẩn bị dữ liệu test, chạy test hồi quy và tiêu chí xuất xưởng (exit criteria).\n2. Áp dụng review chéo, bộ kiểm thử tự động/hồi quy lặp lại được và đào tạo nhóm tuân thủ thống nhất.",
        source: "Lecture 04 (Slides 16–18), Lecture 10 (Slides 26–33), Lecture 09 (Slide 8)"
      },
      {
        label: "c",
        prompt: "Identify who should be responsible for these actions.",
        answer: "• QA / Test Engineers and Developers ('Process Doers'): Responsible for designing/reviewing test cases, executing standardized and regression tests, and logging test results.\n• Project Manager / QA Lead (backed by Senior Management): Responsible for approving testing standards, enforcing release exit criteria, providing time/training/tools, and reviewing quality metrics.",
        answerVi: "• Kỹ sư QA/Tester và Lập trình viên ('Process Doers'): trực tiếp xây dựng test case, thực thi kiểm thử chuẩn hóa và ghi nhận kết quả.\n• Quản lý dự án / Trưởng nhóm QA (cùng lãnh đạo cấp cao): phê duyệt chuẩn kiểm thử, cấp nguồn lực/đào tạo, kiểm soát điều kiện phát hành và theo dõi chỉ số chất lượng.",
        source: "Lecture 04 (Slides 15–16), Lecture 12 (Slide 5), Lecture 09 (Slide 9)"
      },
      {
        label: "d",
        prompt: "Suggest two metrics to evaluate improvement.",
        answer: "1. Post-release defect density (defects per KLOC) or Escaped Defect Percentage — measures whether fewer defects reach end users after release compared to the baseline.\n2. Pre-release defect detection rate (errors uncovered before release) or Rework effort (person-hours spent fixing release defects) — tracks how effectively testing catches defects early and reduces wasted effort.",
        answerVi: "1. Mật độ lỗi sau phát hành (defects/KLOC) hoặc Tỷ lệ lỗi lọt ra sau phát hành (Escaped defect percentage).\n2. Số lỗi phát hiện được trước phát hành hoặc Công sức làm lại/sửa lỗi (rework effort) so với baseline.",
        source: "Lecture 13 (Slides 5, 15, 17), Lecture 04 (Slide 11)"
      }
    ]
  },
  {
    id: 2,
    topicId: "L05",
    relatedTopics: ["L05"],
    title: "Question 2. Improving IT service quality",
    scenario: "An IT support team receives repeated reports of slow system performance and service interruptions.",
    scenarioVi: "Một đội hỗ trợ CNTT liên tục nhận được các báo cáo về hệ thống chạy chậm và gián đoạn dịch vụ.",
    subquestions: [
      {
        label: "a",
        prompt: "Explain what an incident is and give an example from the scenario.",
        answer: "An incident is an unplanned interruption to an IT service or a reduction in the quality of an IT service; Incident Management focuses on restoring normal operations as quickly as possible.\n• Example from the scenario: A user reporting a sudden service interruption (system outage) or abnormally slow system performance that disrupts normal work.",
        answerVi: "Sự cố (Incident) là gián đoạn ngoài kế hoạch hoặc suy giảm chất lượng của dịch vụ CNTT.\n• Ví dụ trong tình huống: báo cáo hệ thống bị gián đoạn (ngừng hoạt động) hoặc hiệu năng hệ thống chạy chậm bất thường.",
        source: "Lecture 05 (Slide 6)",
        externalNote: "Định nghĩa bản chất 'unplanned interruption / reduction in quality' bổ sung theo chuẩn ITIL đi kèm mục tiêu Incident Management ở Slide 6."
      },
      {
        label: "b",
        prompt: "Explain what a problem is in ITIL.",
        answer: "In ITIL, a problem is the underlying root cause (error in the IT infrastructure) responsible for one or more recurring incidents. Problem Management aims to investigate those root causes and prevent or minimize the adverse business effects of errors in the IT infrastructure.",
        answerVi: "Trong ITIL, vấn đề (Problem) là nguyên nhân gốc rễ (lỗi hạ tầng CNTT) gây ra một hoặc nhiều sự cố lặp lại. Problem Management nhằm tìm nguyên nhân gốc để ngăn ngừa và giảm thiểu tác động tiêu cực.",
        source: "Lecture 05 (Slide 6)"
      },
      {
        label: "c",
        prompt: "Suggest two actions to improve the support process.",
        answer: "1. Strengthen Service Desk & Incident Management workflows: Log, categorize, and prioritize all reports through a single Service Desk point of contact and document quick workarounds/escalation rules to restore service faster.\n2. Apply Problem Management and Capacity/Availability Management: Perform root-cause analysis on the repeated slowdowns and outages (e.g., bottlenecked servers, configuration errors) and deploy permanent fixes via Change Management.",
        answerVi: "1. Chuẩn hóa Service Desk & quy trình Incident Management: tiếp nhận, phân loại, ưu tiên tập trung và có phương án xử lý tạm thời/chuyển cấp nhanh để khôi phục dịch vụ.\n2. Áp dụng Problem Management kết hợp Capacity & Availability Management: phân tích nguyên nhân gốc rễ của việc chậm/gián đoạn lặp lại và sửa triệt để qua Change Management.",
        source: "Lecture 05 (Slides 6–8, 18)"
      },
      {
        label: "d",
        prompt: "Suggest two measures to monitor service quality.",
        answer: "1. Mean Time to Restore Service (MTRS) / Average Incident Resolution Time (and SLA compliance rate) — measures support efficiency and adherence to agreed service levels.\n2. System availability / uptime percentage (or number of recurring incidents per month) — measures service stability and whether underlying problems have been resolved.",
        answerVi: "1. Thời gian khôi phục dịch vụ trung bình (MTRS / Incident resolution time) hoặc Tỷ lệ đáp ứng SLA.\n2. Tỷ lệ sẵn sàng/uptime của hệ thống hoặc Số lượng sự cố lặp lại mỗi tháng.",
        source: "Lecture 05 (Slides 8, 19)"
      }
    ]
  },
  {
    id: 3,
    topicId: "S01",
    relatedTopics: ["S01", "S02", "S03", "S04", "S05"],
    title: "Question 3. Applying the five improvement steps",
    scenario: "A software team often delivers projects late because tasks are unclear and progress is not monitored.",
    scenarioVi: "Một nhóm phần mềm thường giao dự án trễ hạn vì công việc không rõ ràng và tiến độ không được theo dõi.",
    subquestions: [
      {
        label: "a",
        prompt: "For Step 1, identify two issues and select one priority.",
        answer: "• Two issues: (1) Unclear task definitions, scope, and ownership; (2) Lack of progress tracking and schedule monitoring.\n• Selected priority: Prioritize clarifying and defining tasks first (as 'low-hanging fruit' with high business impact), because a team cannot accurately track or measure progress until tasks, deliverables, owners, and deadlines are clearly defined.",
        answerVi: "• 2 vấn đề: (1) Đầu việc, phạm vi và người phụ trách không rõ ràng; (2) Không theo dõi/giám sát tiến độ.\n• Chọn ưu tiên: Ưu tiên làm rõ và chuẩn hóa đầu việc trước (cơ hội dễ làm, tác động lớn — 'low-hanging fruit'), vì phải định nghĩa rõ việc thì mới đo lường/theo dõi tiến độ chính xác được.",
        source: "Lecture 09 (Slide 15), Lecture 04 (Slide 10), Lecture 08 (Slides 16–17)"
      },
      {
        label: "b",
        prompt: "For Step 2, describe a simple improved task management process.",
        answer: "Using the ETVX / process-model structure:\n• Entry Criteria (Inputs): Approved requirements/user stories, available team resources, and target schedule.\n• Tasks (Activities & Roles): Break work into clear tasks, assign one owner, estimate effort, set due dates, and update status regularly on a shared task board.\n• Validation: Team Lead / Project Manager reviews completed deliverables against acceptance criteria and compares actual progress against plan.\n• Exit Criteria (Outputs): Verified task output signed off, actual completion time logged for future estimates, and status marked Complete.",
        answerVi: "Thiết kế quy trình quản lý công việc đơn giản theo ETVX:\n• Entry (Đầu vào): yêu cầu đã duyệt, nguồn lực, mốc thời gian.\n• Task (Thực hiện): chia nhỏ đầu việc rõ ràng, gán 1 người phụ trách, ước lượng thời gian, cập nhật trạng thái trên bảng công việc.\n• Validation (Kiểm chứng): đối chiếu sản phẩm với yêu cầu và so sánh tiến độ thực tế vs kế hoạch.\n• Exit (Đầu ra): nghiệm thu hoàn thành và lưu lại thời gian thực tế để ước lượng cho dự án sau.",
        source: "Lecture 10 (Slides 4, 26–33), Lecture 04 (Slides 14–15)"
      },
      {
        label: "c",
        prompt: "For Steps 3 and 4, explain how to assess the current process and propose two improvement actions.",
        answer: "• Step 3 (Assess): Gather evidence by reviewing past project records/schedules (planned vs. actual dates) and interviewing team members and managers to identify root weaknesses and gaps against best practices (e.g., CMMI Project Planning & Monitoring).\n• Step 4 (Improvement Plan — two SMART-Q actions):\n  1. Standardize task definition: Require every task to specify scope, owner, estimate, and due date on a shared board within 30 days (Owner: Team Lead).\n  2. Establish weekly progress tracking: Conduct weekly actual-vs-plan milestone reviews and log corrective actions whenever tasks slip by >10% (Owner: Project Manager).",
        answerVi: "• Bước 3 (Đánh giá): Thu thập bằng chứng bằng cách rà soát hồ sơ/lịch trình dự án cũ và phỏng vấn thành viên để xác định điểm yếu và khoảng trống.\n• Bước 4 (Kế hoạch cải tiến — 2 hành động theo SMART-Q):\n  1. Chuẩn hóa mô tả tác vụ (rõ phạm vi, người làm, ước lượng, hạn chót) cho 100% đầu việc trong 1 tháng.\n  2. Họp rà soát tiến độ thực tế so với kế hoạch hằng tuần và lập hành động khắc phục ngay khi có dấu hiệu trễ.",
        source: "Lecture 11 (Slides 18–19), Lecture 12 (Slides 7–15), Lecture 04 (Slide 30)"
      },
      {
        label: "d",
        prompt: "For Step 5, suggest two metrics to measure improvement.",
        answer: "1. On-Time Delivery (OTD) / Schedule Conformance Rate — percentage of tasks or projects completed on or before their promised deadline.\n2. Schedule Variance / Duration Estimation Accuracy — difference between estimated and actual time/effort required to finish tasks.",
        answerVi: "1. Tỷ lệ giao hàng đúng hạn (On-Time Delivery / Schedule conformance).\n2. Độ lệch tiến độ (Schedule variance) hoặc Độ chính xác ước lượng thời gian (Duration estimation accuracy).",
        source: "Lecture 13 (Slides 5, 15, 23), Lecture 08 (Slide 21)"
      }
    ]
  },
  {
    id: 4,
    topicId: "L04",
    relatedTopics: ["L04"],
    title: "Question 4. CMMI – Improving process maturity",
    scenario: "A software company has no standard development process. Each team works differently, and project deadlines are often missed.",
    scenarioVi: "Một công ty phần mềm không có quy trình phát triển chuẩn. Mỗi nhóm làm một kiểu và thường xuyên trễ hạn dự án.",
    subquestions: [
      {
        label: "a",
        prompt: "What does CMMI stand for?",
        answer: "CMMI stands for Capability Maturity Model Integration.",
        answerVi: "CMMI là viết tắt của Capability Maturity Model Integration (Mô hình tích hợp trưởng thành năng lực).",
        source: "Lecture 04 (Slides 21, 23)"
      },
      {
        label: "b",
        prompt: "What is the main purpose of CMMI?",
        answer: "The main purpose of CMMI is to assess an organization's process maturity/capability and guide systematic software and systems engineering process improvement through well-defined process areas, goals, and good practices.",
        answerVi: "Mục đích chính của CMMI là đánh giá năng lực trưởng thành quy trình và định hướng cải tiến quy trình phát triển phần mềm/hệ thống một cách bài bản thông qua các vùng quy trình, mục tiêu và thực hành tốt.",
        source: "Lecture 04 (Slides 21, 23–24, 33)"
      },
      {
        label: "c",
        prompt: "Name the five CMMI maturity levels (Levels 1–5).",
        answer: "Level 1 – Initial\nLevel 2 – Managed (Repeatable in original CMM)\nLevel 3 – Defined\nLevel 4 – Quantitatively Managed (Managed in original CMM)\nLevel 5 – Optimizing",
        answerVi: "Mức 1 – Initial | Mức 2 – Managed | Mức 3 – Defined | Mức 4 – Quantitatively Managed | Mức 5 – Optimizing.",
        source: "Lecture 04 (Slides 22, 29–30)"
      },
      {
        label: "d",
        prompt: "Suggest two actions to improve the company’s software process.",
        answer: "1. Adopt Level 2 (Managed) project management practices: Implement Project Planning, Requirements Management, and Project Monitoring & Control so teams create realistic schedules, track progress against plans, and take corrective action when deviations occur.\n2. Establish Level 3 (Defined) organization-wide standard processes: Create an Organizational Process Definition (standard development procedures, templates, and roles shared across all teams) supported by Organizational Training.",
        answerVi: "1. Áp dụng các vùng quy trình Mức 2 (Managed): Lập kế hoạch dự án (Project Planning), Quản lý yêu cầu và Theo dõi & Kiểm soát dự án để kiểm soát hạn chót.\n2. Xây dựng chuẩn Mức 3 (Defined): Thiết lập bộ quy trình chuẩn dùng chung toàn công ty (Organizational Process Definition) kết hợp đào tạo thống nhất (Organizational Training) để các nhóm không còn làm tự phát mỗi nơi một kiểu.",
        source: "Lecture 04 (Slides 25, 27, 29–30)"
      }
    ]
  },
  {
    id: 5,
    topicId: "L05",
    relatedTopics: ["L05"],
    title: "Question 5. ITIL – Managing IT services",
    scenario: "Students cannot access an online learning system. The IT support team receives many requests about the same issue.",
    scenarioVi: "Sinh viên không thể truy cập hệ thống học trực tuyến. Đội hỗ trợ CNTT nhận được rất nhiều yêu cầu về cùng một sự cố này.",
    subquestions: [
      {
        label: "a",
        prompt: "What does ITIL stand for?",
        answer: "ITIL stands for Information Technology Infrastructure Library.",
        answerVi: "ITIL là viết tắt của Information Technology Infrastructure Library.",
        source: "Lecture 05 (Slides 1–2)"
      },
      {
        label: "b",
        prompt: "What is the purpose of incident management?",
        answer: "The purpose of Incident Management is to restore normal IT service operations as quickly as possible and minimize the adverse impact of service disruptions on users and business operations.",
        answerVi: "Mục đích của Quản lý sự cố (Incident Management) là khôi phục hoạt động dịch vụ CNTT bình thường nhanh nhất có thể và giảm thiểu ảnh hưởng tiêu cực tới người dùng.",
        source: "Lecture 05 (Slide 6)"
      },
      {
        label: "c",
        prompt: "Suggest two actions the support team should take.",
        answer: "1. Consolidate tickets & restore access quickly (Service Desk / Incident Management): Link all duplicate student reports to a single major incident, notify students of the outage status, and apply an immediate workaround or recovery procedure to restore system access as fast as possible.\n2. Investigate and eliminate the root cause (Problem & Change Management): Once access is restored, escalate to Problem Management to diagnose why the outage occurred (e.g., server overload, authentication failure, or bad deployment) and apply an authorized permanent fix through Change Management.",
        answerVi: "1. Gom nhóm phiếu báo lỗi & khôi phục nhanh (Service Desk / Incident Management): liên kết các báo cáo trùng lặp thành một sự cố lớn, thông báo trạng thái cho sinh viên và áp dụng biện pháp khắc phục/dự phòng nhanh để mở lại truy cập.\n2. Tìm và xử lý nguyên nhân gốc (Problem & Change Management): chuyển sang Problem Management để tìm nguyên nhân tận gốc (quá tải máy chủ, lỗi đăng nhập, lỗi cấu hình...) và sửa vĩnh viễn qua Change Management.",
        source: "Lecture 05 (Slides 6–7, 18)"
      },
      {
        label: "d",
        prompt: "Suggest one metric to evaluate incident management.",
        answer: "Mean Time to Restore Service (MTRS) / Average Incident Resolution Time (elapsed time from reporting to service restoration) — or the percentage of incidents resolved within agreed SLA target times.",
        answerVi: "Thời gian khôi phục dịch vụ trung bình (MTRS / Average Incident Resolution Time) hoặc Tỷ lệ sự cố được xử lý đúng hạn theo cam kết SLA.",
        source: "Lecture 05 (Slides 8, 19)"
      }
    ]
  },
  {
    id: 6,
    topicId: "L06",
    relatedTopics: ["L06"],
    title: "Question 6. COBIT – IT governance and management",
    scenario: "A company has unclear IT responsibilities and employees sometimes access confidential data without permission.",
    scenarioVi: "Một công ty có trách nhiệm CNTT không rõ ràng và nhân viên đôi khi truy cập dữ liệu mật mà không được phép.",
    subquestions: [
      {
        label: "a",
        prompt: "What does COBIT stand for?",
        answer: "COBIT stands for Control Objectives for Information and Related Technology.",
        answerVi: "COBIT là viết tắt của Control Objectives for Information and Related Technology.",
        source: "Lecture 06 (Slides 1–2, 7)"
      },
      {
        label: "b",
        prompt: "What is the main purpose of COBIT?",
        answer: "The main purpose of COBIT is to provide an authoritative, comprehensive framework of good practices and IT control objectives for IT governance, management, risk management, and auditing—bridging business risks, technical issues, control needs, and performance measurement so IT supports enterprise goals.",
        answerVi: "Mục đích chính của COBIT là cung cấp khuôn khổ các thực hành tốt và mục tiêu kiểm soát cho quản trị, quản lý, kiểm soát rủi ro và kiểm toán CNTT, giúp CNTT hỗ trợ và tối đa hóa giá trị cho doanh nghiệp.",
        source: "Lecture 06 (Slides 4, 7, 19)"
      },
      {
        label: "c",
        prompt: "Explain one difference between IT governance and IT management.",
        answer: "IT Governance sets strategic direction, aligns IT with business objectives, and oversees value delivery and risk at the executive/board level, whereas IT Management plans, builds/acquires, delivers/supports, and monitors day-to-day IT processes and controls to execute that direction.",
        answerVi: "Quản trị CNTT (IT Governance) tập trung ở cấp lãnh đạo để định hướng chiến lược, liên kết mục tiêu và giám sát giá trị/rủi ro; còn Quản lý CNTT (IT Management) tập trung lập kế hoạch, triển khai, vận hành và kiểm soát các hoạt động CNTT hằng ngày theo định hướng đó.",
        source: "Lecture 06 (Slides 6, 13–19)"
      },
      {
        label: "d",
        prompt: "Suggest two controls to address the company’s problems.",
        answer: "1. Clear IT Organization & Role Definition (COBIT PO4 – Define the IT organisation and relationships): Formally define and communicate IT roles, ownership, and accountability across the organization.\n2. System Security & Access Authorization Controls (COBIT DS5 – Ensure systems security, protecting Confidentiality): Require formal approval before granting access, enforce role-based least-privilege permissions, and monitor/audit access logs regularly (COBIT M1/M2).",
        answerVi: "1. Phân định rõ cơ cấu tổ chức, vai trò và trách nhiệm CNTT (quy trình PO4 trong COBIT).\n2. Áp dụng kiểm soát bảo mật và phân quyền truy cập (quy trình DS5 & tiêu chí Confidentiality trong COBIT): yêu cầu phê duyệt trước khi cấp quyền, phân quyền theo vai trò (least privilege) và định kỳ kiểm tra/giám sát nhật ký truy cập (M1/M2).",
        source: "Lecture 06 (Slides 11, 22)"
      }
    ]
  },
  {
    id: 7,
    topicId: "L07",
    relatedTopics: ["L07"],
    title: "Question 7. ISO 9000 – Quality management",
    scenario: "A software company receives customer complaints because its products do not consistently meet requirements.",
    scenarioVi: "Một công ty phần mềm nhận nhiều phàn nàn từ khách hàng vì sản phẩm không đáp ứng yêu cầu một cách nhất quán.",
    subquestions: [
      {
        label: "a",
        prompt: "What is the main purpose of the ISO 9000 family?",
        answer: "The main purpose of the ISO 9000 family is to provide an internationally recognized framework defining the required elements of an effective Quality Management System (QMS), enabling organizations to consistently deliver products/services that satisfy customer and regulatory requirements, enhance customer satisfaction, and achieve continual improvement.",
        answerVi: "Mục đích chính của họ ISO 9000 là thiết lập khuôn khổ các yếu tố cần thiết của một Hệ thống quản lý chất lượng (QMS) hiệu quả, giúp doanh nghiệp cung cấp sản phẩm/dịch vụ ổn định, thỏa mãn yêu cầu khách hàng và cải tiến liên tục.",
        source: "Lecture 07 (Slides 2–4, 9, 13–14)"
      },
      {
        label: "b",
        prompt: "What is the difference between ISO 9000 and ISO 9001?",
        answer: "ISO 9000 covers QMS fundamentals and vocabulary (and names the entire family) and is NOT certifiable, whereas ISO 9001 specifies the auditable QMS requirements and is the ONLY standard in the ISO 9000 family used for certification.",
        answerVi: "ISO 9000 quy định nguyên tắc cơ bản & từ vựng (không dùng để chứng nhận), còn ISO 9001 quy định các yêu cầu cụ thể của QMS và là tiêu chuẩn duy nhất trong họ ISO 9000 dùng để cấp chứng nhận.",
        source: "Lecture 07 (Slides 9, 14)"
      },
      {
        label: "c",
        prompt: "Suggest two actions to improve product quality.",
        answer: "1. Enforce Process Control, Contract/Design Review, and Inspection & Testing: Formally review and confirm customer requirements, follow documented work instructions and quality plans, and verify products against documented quality criteria before release.\n2. Conduct Internal Quality Audits and Corrective Action: Systematically track non-conforming products and customer complaints, eliminate root causes to prevent recurrence, and strengthen management review and staff training.",
        answerVi: "1. Thiết lập Kiểm soát quy trình (Process Control), Rà soát hợp đồng/yêu cầu & Kiểm tra/Kiểm thử: xác nhận rõ yêu cầu khách hàng, tuân thủ hướng dẫn công việc chuẩn và kiểm tra sản phẩm theo tiêu chí chất lượng trước khi giao.\n2. Thực hiện Đánh giá chất lượng nội bộ (Internal Quality Audit) và Hành động khắc phục (Corrective Action) để xử lý sản phẩm không phù hợp, loại bỏ nguyên nhân gốc của phàn nàn và tăng cường đào tạo.",
        source: "Lecture 07 (Slides 15–17)"
      },
      {
        label: "d",
        prompt: "Suggest one way to measure customer satisfaction.",
        answer: "Collect structured Customer Satisfaction Surveys / feedback scores (e.g., Customer Satisfaction Index) after each delivery, or track the number/rate of customer complaints and product returns over time.",
        answerVi: "Thu thập khảo sát mức độ hài lòng của khách hàng (Customer Satisfaction Survey / Index) sau mỗi lần bàn giao, hoặc theo dõi số lượng/tỷ lệ khiếu nại khách hàng theo thời gian.",
        source: "Lecture 07 (Slide 9), Lecture 08 (Slide 22), Lecture 12 (Slide 16), Lecture 03 (Slide 8)"
      }
    ]
  },
  {
    id: 8,
    topicId: "L08",
    relatedTopics: ["L08", "S05"],
    title: "Question 8. Six Sigma – Reducing software defects",
    scenario: "A software team finds many defects in its releases and wants to reduce the number of defects.",
    scenarioVi: "Một nhóm phần mềm phát hiện nhiều lỗi trong các bản phát hành và muốn giảm số lượng lỗi.",
    subquestions: [
      {
        label: "a",
        prompt: "What is the main goal of Six Sigma?",
        answer: "The main goal of Six Sigma is to reduce defects and minimize process variation ('Variation is the Enemy') through customer-focused, data-driven decisions to achieve breakthrough quality improvements (statistically targeting ≤ 3.4 defects per million opportunities).",
        answerVi: "Mục tiêu chính của Six Sigma là giảm thiểu lỗi và giảm sự biến động của quy trình dựa trên dữ liệu và hướng khách hàng (hướng tới mức năng lực 6σ ≤ 3,4 lỗi/1 triệu cơ hội).",
        source: "Lecture 08 (Slides 3, 5, 8, 25)"
      },
      {
        label: "b",
        prompt: "What does DMAIC stand for?",
        answer: "DMAIC stands for Define, Measure, Analyze, Improve, and Control.",
        answerVi: "DMAIC = Define (Xác định) – Measure (Đo lường) – Analyze (Phân tích) – Improve (Cải tiến) – Control (Kiểm soát).",
        source: "Lecture 08 (Slide 9)"
      },
      {
        label: "c",
        prompt: "Give one example of an action in the Analyze phase and one in the Improve phase.",
        answer: "• Analyze phase example: Perform root-cause analysis using a Pareto chart of defect categories and a Cause-and-Effect (fishbone) diagram (or FMEA) to identify which critical process inputs (KPIVs / critical Xs—such as unclear requirements or skipped reviews) cause most release defects.\n• Improve phase example: Redesign the development/testing process to address those root causes—such as introducing mandatory peer code reviews, standardized checklists (mistake-proofing), and automated regression tests—and pilot-test the improved workflow.",
        answerVi: "• Ví dụ giai đoạn Analyze: Phân tích nguyên nhân gốc bằng biểu đồ Pareto phân loại lỗi và biểu đồ nhân quả (Cause & Effect / FMEA) để tìm ra các yếu tố đầu vào cốt lõi (critical Xs) gây nhiều lỗi nhất.\n• Ví dụ giai đoạn Improve: Thiết kế lại quy trình phát triển/kiểm thử để khắc phục nguyên nhân gốc (ví dụ: áp dụng review code bắt buộc, checklist chống sai lỗi, kiểm thử hồi quy tự động) và chạy thử nghiệm.",
        source: "Lecture 08 (Slides 10, 13–14)"
      },
      {
        label: "d",
        prompt: "Suggest one metric to check whether defects have decreased.",
        answer: "Defect density (number of defects per KLOC), total defects per release / escaped defect percentage, or Defects Per Million Opportunities (DPMO / Sigma level) compared before and after improvement.",
        answerVi: "Mật độ lỗi (defects per KLOC), số lỗi trên mỗi bản phát hành / tỷ lệ lỗi lọt ra sau phát hành, hoặc chỉ số DPMO / mức Sigma so sánh trước và sau cải tiến.",
        source: "Lecture 08 (Slide 8), Lecture 13 (Slides 15, 17)"
      }
    ]
  }
];
