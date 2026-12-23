/* SPQM Exam Review — Part I: 45 Multiple-Choice Questions
 * Grounded in Lecture_01 through Lecture_14 and SPQM_Review_Student_Updated.pdf
 */
window.SPQM_TOPICS = [
  { id: "L01", short: "Lec 01", name: "Lecture 01 – Software Process", lectureRef: "Lecture 01" },
  { id: "L02", short: "Lec 02", name: "Lecture 02 – Value of Process Improvement", lectureRef: "Lecture 02 & 03" },
  { id: "L04", short: "Lec 04", name: "Lecture 04 – Process Improvement: CMMI", lectureRef: "Lecture 04" },
  { id: "L05", short: "Lec 05", name: "Lecture 05 – ITIL", lectureRef: "Lecture 05" },
  { id: "L06", short: "Lec 06", name: "Lecture 06 – COBIT", lectureRef: "Lecture 06" },
  { id: "L07", short: "Lec 07", name: "Lecture 07 – ISO 9000", lectureRef: "Lecture 07" },
  { id: "L08", short: "Lec 08", name: "Lecture 08 – Six Sigma", lectureRef: "Lecture 08" },
  { id: "S01", short: "Step 1", name: "Step 1 – Organize and Prioritize", lectureRef: "Lecture 09" },
  { id: "S02", short: "Step 2", name: "Step 2 – Design a Process", lectureRef: "Lecture 10" },
  { id: "S03", short: "Step 3", name: "Step 3 – Assess a Software Process", lectureRef: "Lecture 11" },
  { id: "S04", short: "Step 4", name: "Step 4 – Develop an Improvement Plan", lectureRef: "Lecture 12" },
  { id: "S05", short: "Step 5", name: "Step 5 – Measure Improvement and Progress", lectureRef: "Lecture 13" }
];

window.SPQM_MCQS = [
  // Lecture 01 – Software Process
  {
    id: 1,
    topicId: "L01",
    question: "What is a software process?",
    options: [
      { key: "A", text: "A set of activities used to develop and maintain software" },
      { key: "B", text: "A programming language" },
      { key: "C", text: "A hardware device" },
      { key: "D", text: "A finished application" }
    ],
    answer: "A",
    explanation: "A software process is a defined set of steps/activities used to develop, produce, and maintain a software product or service that satisfies customer needs.",
    explanationVi: "Quy trình phần mềm là tập hợp các bước/hoạt động có cấu trúc dùng để phát triển và bảo trì phần mềm nhằm đáp ứng nhu cầu khách hàng.",
    source: "Lecture 01 (Slide 3), Lecture 02 (Slide 2), Lecture 04 (Slide 14)"
  },
  {
    id: 2,
    topicId: "L01",
    question: "Which activity identifies what users need?",
    options: [
      { key: "A", text: "Deployment" },
      { key: "B", text: "Data backup" },
      { key: "C", text: "Requirements analysis" },
      { key: "D", text: "Code compilation" }
    ],
    answer: "C",
    explanation: "Requirements analysis (and requirements development) focuses on understanding, analyzing, and validating what users and customers need from the software.",
    explanationVi: "Phân tích yêu cầu (Requirements analysis) là hoạt động xác định, phân tích và làm rõ nhu cầu của người dùng/khách hàng.",
    source: "Lecture 01 (Slide 3), Lecture 04 (Slides 14, 26–28)"
  },
  {
    id: 3,
    topicId: "L01",
    question: "Which activity checks whether software meets its requirements?",
    options: [
      { key: "A", text: "Hardware purchasing" },
      { key: "B", text: "Recruitment" },
      { key: "C", text: "Budget approval" },
      { key: "D", text: "Software testing" }
    ],
    answer: "D",
    explanation: "Software testing (verification and validation) checks whether the software product and its artifacts satisfy specified customer requirements.",
    explanationVi: "Kiểm thử phần mềm (Software testing) dùng để kiểm tra và xác nhận phần mềm có đáp ứng đúng các yêu cầu đã đặt ra hay không.",
    source: "Lecture 04 (Slides 16–17, 26), Lecture 07 (Slide 15), Lecture 10 (Slide 30)"
  },
  {
    id: 4,
    topicId: "L01",
    question: "What is a key feature of an iterative process?",
    options: [
      { key: "A", text: "Development proceeds through repeated cycles" },
      { key: "B", text: "All work occurs in one activity" },
      { key: "C", text: "Testing is permanently excluded" },
      { key: "D", text: "Requirements are never reviewed" }
    ],
    answer: "A",
    explanation: "An iterative process progresses through repeated cycles (similar to repeating improvement cycles like PDCA or Agile iterations) to refine work and improve quality.",
    explanationVi: "Quy trình lặp (iterative) triển khai phát triển qua nhiều chu kỳ lặp lại để cải tiến dần sản phẩm (tương đồng với vòng lặp PDCA/Agile trong bài giảng).",
    source: "Lecture 01 (Slide 9), Lecture 02 (Slides 13, 19), Lecture 04 (Slides 4, 20)",
    externalNote: "Định nghĩa quy trình lặp SDLC được đối chiếu thêm với kiến thức Kỹ nghệ phần mềm chuẩn bên cạnh mô hình vòng lặp trong slide."
  },
  {
    id: 5,
    topicId: "L01",
    question: "Why should a software process be documented?",
    options: [
      { key: "A", text: "To avoid collecting feedback" },
      { key: "B", text: "To guarantee zero defects" },
      { key: "C", text: "To make activities and responsibilities clear" },
      { key: "D", text: "To eliminate all communication" }
    ],
    answer: "C",
    explanation: "Documenting a process (process modelling / work instructions) explicitly defines tasks, roles, responsibilities, inputs, and deliverables so everyone understands how work is performed.",
    explanationVi: "Tài liệu hóa quy trình giúp các hoạt động, vai trò, trách nhiệm, đầu vào và đầu ra được xác định rõ ràng, dễ hiểu và thống nhất.",
    source: "Lecture 04 (Slides 3, 13–15), Lecture 07 (Slides 16–17), Lecture 10 (Slides 4, 10)"
  },

  // Lecture 02 – Value of Process Improvement
  {
    id: 6,
    topicId: "L02",
    question: "What is the main goal of software process improvement?",
    options: [
      { key: "A", text: "Increase unnecessary paperwork" },
      { key: "B", text: "Remove all quality checks" },
      { key: "C", text: "Improve process effectiveness and efficiency" },
      { key: "D", text: "Replace every employee" }
    ],
    answer: "C",
    explanation: "Process improvement aims to strengthen workflow efficiency, eliminate waste/non-value-added variation, and improve effectiveness so the resulting software meets customer quality goals.",
    explanationVi: "Mục tiêu chính của cải tiến quy trình là nâng cao hiệu quả (effectiveness) và hiệu suất (efficiency), loại bỏ lãng phí để nâng cao chất lượng phần mềm.",
    source: "Lecture 01 (Slides 6, 12–13), Lecture 02 (Slide 10), Lecture 05 (Slide 19)"
  },
  {
    id: 7,
    topicId: "L02",
    question: "Which is a potential benefit of process improvement?",
    options: [
      { key: "A", text: "Longer delays" },
      { key: "B", text: "Reduced rework" },
      { key: "C", text: "More avoidable defects" },
      { key: "D", text: "Less predictable delivery" }
    ],
    answer: "B",
    explanation: "Improving processes detects defects earlier (avoiding 10-to-1 cost escalation) and reduces internal failure costs such as rework, re-testing, and delays.",
    explanationVi: "Cải tiến quy trình giúp phát hiện lỗi sớm, giảm đáng kể công sức làm lại (rework) và các chi phí do chất lượng kém.",
    source: "Lecture 02 (Slides 6–7), Lecture 03 (Slides 7, 11–12), Lecture 12 (Slide 4)"
  },
  {
    id: 8,
    topicId: "L02",
    question: "Why establish a baseline before improvement?",
    options: [
      { key: "A", text: "To select a programming language" },
      { key: "B", text: "To compare performance before and after changes" },
      { key: "C", text: "To avoid measuring results" },
      { key: "D", text: "To eliminate project goals" }
    ],
    answer: "B",
    explanation: "Baseline measurements record current process performance before changes are applied so the team can objectively compare 'Before & After' results.",
    explanationVi: "Thiết lập đường cơ sở (baseline) giúp ghi nhận hiệu suất hiện tại để so sánh khách quan 'trước và sau' khi cải tiến.",
    source: "Lecture 04 (Slide 5), Lecture 09 (Slides 16, 19), Lecture 13 (Slides 13, 18–19)"
  },
  {
    id: 9,
    topicId: "L02",
    question: "Which measure can indicate improved product quality?",
    options: [
      { key: "A", text: "More meetings" },
      { key: "B", text: "Lower defect density" },
      { key: "C", text: "More office space" },
      { key: "D", text: "Higher electricity usage" }
    ],
    answer: "B",
    explanation: "Defect density (defects per KLOC / release quality f/kNLOC) directly measures software correctness; a lower defect density indicates higher product quality.",
    explanationVi: "Mật độ lỗi thấp hơn (Lower defect density — số lỗi trên KLOC) là chỉ số trực tiếp phản ánh chất lượng sản phẩm được cải thiện.",
    source: "Lecture 09 (Slide 19), Lecture 13 (Slides 5, 17)"
  },
  {
    id: 10,
    topicId: "L02",
    question: "Why involve employees in improvement?",
    options: [
      { key: "A", text: "They can eliminate all risks" },
      { key: "B", text: "They understand daily work and can support changes" },
      { key: "C", text: "They make measurement unnecessary" },
      { key: "D", text: "They replace customer feedback" }
    ],
    answer: "B",
    explanation: "Involving stakeholders and process 'doers' ensures you capture how daily work actually happens, builds process ownership, and reduces resistance to change.",
    explanationVi: "Sự tham gia của nhân viên (những người trực tiếp làm quy trình — 'process doers') giúp hiểu rõ thực tế công việc hằng ngày, tăng sự đồng thuận và giảm sự phản kháng thay đổi.",
    source: "Lecture 09 (Slides 5, 15), Lecture 12 (Slide 5), Lecture 08 (Slide 20)"
  },

  // Lecture 04 – Process Improvement: CMMI
  {
    id: 11,
    topicId: "L04",
    question: "What is the primary purpose of CMMI?",
    options: [
      { key: "A", text: "Define a programming syntax" },
      { key: "B", text: "Manage computer hardware" },
      { key: "C", text: "Guide process and performance improvement" },
      { key: "D", text: "Provide a database engine" }
    ],
    answer: "C",
    explanation: "CMMI is an integrated capability maturity framework created by SEI to assess process capability and guide software and systems engineering process improvement.",
    explanationVi: "Mục đích chính của CMMI là đánh giá năng lực trưởng thành và định hướng cải tiến quy trình, nâng cao hiệu suất phát triển phần mềm/hệ thống.",
    source: "Lecture 04 (Slides 21, 23, 33)"
  },
  {
    id: 12,
    topicId: "L04",
    question: "In the traditional five-level CMMI maturity sequence, what is Level 1?",
    options: [
      { key: "A", text: "Defined" },
      { key: "B", text: "Initial" },
      { key: "C", text: "Optimizing" },
      { key: "D", text: "Managed" }
    ],
    answer: "B",
    explanation: "Level 1 in the traditional five-level maturity sequence is Initial (processes are essentially uncontrolled / ad hoc).",
    explanationVi: "Trong thang 5 mức độ trưởng thành truyền thống của CMMI, Mức 1 là Initial (Khởi đầu — quy trình chưa kiểm soát, tự phát).",
    source: "Lecture 04 (Slide 22)"
  },
  {
    id: 13,
    topicId: "L04",
    question: "Which maturity level emphasizes managed project processes?",
    options: [
      { key: "A", text: "Level 3 – Defined" },
      { key: "B", text: "Level 1 – Initial" },
      { key: "C", text: "Level 5 – Optimizing" },
      { key: "D", text: "Level 2 – Managed" }
    ],
    answer: "D",
    explanation: "Level 2 – Managed focuses on project-level management process areas such as Project Planning, Project Monitoring & Control, Requirements Management, and Measurement & Analysis.",
    explanationVi: "Mức 2 – Managed tập trung vào việc quản lý các quy trình ở cấp độ dự án (lập kế hoạch, theo dõi và kiểm soát dự án, quản lý yêu cầu...).",
    source: "Lecture 04 (Slides 29–30)"
  },
  {
    id: 14,
    topicId: "L04",
    question: "Which maturity level emphasizes organization-wide standard processes?",
    options: [
      { key: "A", text: "Level 2 – Managed" },
      { key: "B", text: "Level 3 – Defined" },
      { key: "C", text: "Level 4 – Quantitatively Managed" },
      { key: "D", text: "Level 1 – Initial" }
    ],
    answer: "B",
    explanation: "Level 3 – Defined establishes organization-wide standard processes, procedures, and strategies (e.g., Organizational Process Definition and Organizational Training).",
    explanationVi: "Mức 3 – Defined nhấn mạnh việc chuẩn hóa và định nghĩa quy trình thống nhất trên toàn tổ chức.",
    source: "Lecture 04 (Slides 22, 25, 29)"
  },
  {
    id: 15,
    topicId: "L04",
    question: "Which maturity level emphasizes continuous improvement?",
    options: [
      { key: "A", text: "Level 3 – Defined" },
      { key: "B", text: "Level 5 – Optimizing" },
      { key: "C", text: "Level 2 – Managed" },
      { key: "D", text: "Level 1 – Initial" }
    ],
    answer: "B",
    explanation: "Level 5 – Optimizing focuses on continuous process improvement strategies, causal analysis, and organizational innovation and deployment.",
    explanationVi: "Mức 5 – Optimizing (Tối ưu hóa) tập trung vào cải tiến quy trình liên tục và đổi mới sáng tạo trong tổ chức.",
    source: "Lecture 04 (Slides 22, 25–26, 29)"
  },

  // Lecture 05 – ITIL
  {
    id: 16,
    topicId: "L05",
    question: "What does ITIL primarily support?",
    options: [
      { key: "A", text: "Database normalization" },
      { key: "B", text: "Programming language design" },
      { key: "C", text: "IT service management" },
      { key: "D", text: "Hardware manufacturing" }
    ],
    answer: "C",
    explanation: "ITIL (Information Technology Infrastructure Library) is a collection of best practices providing a standard approach for efficient and effective IT Service Management (ITSM).",
    explanationVi: "ITIL chủ yếu hỗ trợ Quản trị dịch vụ CNTT (IT Service Management), cung cấp bộ thực hành tốt nhất để cung cấp dịch vụ CNTT hiệu quả.",
    source: "Lecture 05 (Slides 2, 10, 21)"
  },
  {
    id: 17,
    topicId: "L05",
    question: "What is the main objective of incident management?",
    options: [
      { key: "A", text: "Approve annual budgets" },
      { key: "B", text: "Find every root cause before restoring service" },
      { key: "C", text: "Restore normal service as quickly as possible" },
      { key: "D", text: "Design new hardware" }
    ],
    answer: "C",
    explanation: "In ITIL Service Support / Service Operation, Incident Management's primary objective is to restore normal operations as quickly as possible.",
    explanationVi: "Mục tiêu chính của Quản lý sự cố (Incident Management) là khôi phục hoạt động dịch vụ bình thường nhanh nhất có thể.",
    source: "Lecture 05 (Slide 6)"
  },
  {
    id: 18,
    topicId: "L05",
    question: "What is the focus of problem management?",
    options: [
      { key: "A", text: "Identify and manage causes of incidents" },
      { key: "B", text: "Create marketing campaigns" },
      { key: "C", text: "Record employee attendance" },
      { key: "D", text: "Increase service interruptions" }
    ],
    answer: "A",
    explanation: "Problem Management focuses on identifying and managing underlying errors/root causes of incidents in the IT infrastructure to prevent and minimize adverse business impact.",
    explanationVi: "Quản lý vấn đề (Problem Management) tập trung tìm hiểu và xử lý nguyên nhân gốc rễ gây ra các sự cố để ngăn ngừa tái diễn và giảm tác động xấu.",
    source: "Lecture 05 (Slide 6)",
    externalNote: "Slide 6 định nghĩa Problem Management là ngăn ngừa/giảm tác động của lỗi hạ tầng CNTT; định nghĩa ITIL chuẩn làm rõ thêm rằng Problem là nguyên nhân gốc rễ của các sự cố."
  },
  {
    id: 19,
    topicId: "L05",
    question: "Which is an example of a service request?",
    options: [
      { key: "A", text: "A network outage interrupts service" },
      { key: "B", text: "A database becomes unavailable" },
      { key: "C", text: "A server unexpectedly crashes" },
      { key: "D", text: "A user requests a standard password reset" }
    ],
    answer: "D",
    explanation: "A standard password reset is a routine user request handled by Request Fulfillment (Service Operation), whereas outages, unavailable databases, and crashes are unplanned Incidents.",
    explanationVi: "Yêu cầu đặt lại mật khẩu tiêu chuẩn là một Service Request (thuộc Request Fulfillment), còn mất mạng, lỗi database hay sập server đều là sự cố (Incident).",
    source: "Lecture 05 (Slides 6, 18)",
    externalNote: "Slide 18 liệt kê Request Fulfillment tách biệt với Incident Management; ví dụ 'password reset' là ví dụ tiêu chuẩn của ITIL."
  },
  {
    id: 20,
    topicId: "L05",
    question: "Why is continual improvement important in ITIL?",
    options: [
      { key: "A", text: "To remove service measurement" },
      { key: "B", text: "To prevent all service changes" },
      { key: "C", text: "To align services and practices with changing needs" },
      { key: "D", text: "To ignore customer feedback" }
    ],
    answer: "C",
    explanation: "Continual Service Improvement (CSI) continually improves the effectiveness and efficiency of IT services and processes so they better meet changing business and customer requirements.",
    explanationVi: "Cải tiến dịch vụ liên tục (CSI) giúp dịch vụ và quy trình CNTT liên tục thích ứng, đáp ứng tốt hơn nhu cầu kinh doanh và khách hàng đang thay đổi.",
    source: "Lecture 05 (Slides 10, 19)"
  },

  // Lecture 06 – COBIT
  {
    id: 21,
    topicId: "L06",
    question: "What does COBIT primarily provide?",
    options: [
      { key: "A", text: "A programming framework" },
      { key: "B", text: "A framework for governance and management of enterprise information and technology" },
      { key: "C", text: "A testing language" },
      { key: "D", text: "A database engine" }
    ],
    answer: "B",
    explanation: "COBIT is a comprehensive, globally accepted framework of good practices and control objectives for IT governance, IT management, risk management, and auditing.",
    explanationVi: "COBIT cung cấp một khuôn khổ (framework) toàn diện cho việc quản trị (governance) và quản lý (management) thông tin và công nghệ doanh nghiệp.",
    source: "Lecture 06 (Slides 4, 7, 19, 21)"
  },
  {
    id: 22,
    topicId: "L06",
    question: "Which activity belongs primarily to governance?",
    options: [
      { key: "A", text: "Execute a unit test" },
      { key: "B", text: "Install a printer" },
      { key: "C", text: "Evaluate stakeholder needs and direct priorities" },
      { key: "D", text: "Fix a software bug" }
    ],
    answer: "C",
    explanation: "IT Governance enables executives and governing bodies to evaluate stakeholder/business needs, direct IT for optimal advantage, align IT with business goals, and oversee value and risks.",
    explanationVi: "Quản trị (Governance) thuộc trách nhiệm cấp lãnh đạo: đánh giá nhu cầu các bên liên quan, định hướng chiến lược/ưu tiên và giám sát giá trị, rủi ro CNTT.",
    source: "Lecture 06 (Slides 18–19)"
  },
  {
    id: 23,
    topicId: "L06",
    question: "Which activity belongs primarily to management?",
    options: [
      { key: "A", text: "Set governing-body direction" },
      { key: "B", text: "Plan and execute activities aligned with governance direction" },
      { key: "C", text: "Replace all business objectives" },
      { key: "D", text: "Ignore performance monitoring" }
    ],
    answer: "B",
    explanation: "IT Management plans, acquires/implements, delivers/supports, and monitors IT activities and processes in alignment with the strategic direction set by governance.",
    explanationVi: "Quản lý (Management) thực hiện lập kế hoạch, triển khai, vận hành và giám sát các hoạt động CNTT bám sát định hướng của quản trị (4 miền PO, AI, DS, ME).",
    source: "Lecture 06 (Slides 6, 9, 13–17)"
  },
  {
    id: 24,
    topicId: "L06",
    question: "Why should IT objectives align with business goals?",
    options: [
      { key: "A", text: "To avoid risk management" },
      { key: "B", text: "To ensure technology supports organizational value" },
      { key: "C", text: "To increase complexity" },
      { key: "D", text: "To eliminate accountability" }
    ],
    answer: "B",
    explanation: "Strategic Alignment and Value Delivery ensure that IT delivers the information and services the enterprise needs to achieve its business objectives and maximize organizational value.",
    explanationVi: "Liên kết mục tiêu CNTT với mục tiêu kinh doanh (Strategic Alignment) đảm bảo công nghệ thực sự tạo ra và tối đa hóa giá trị cho doanh nghiệp (Value Delivery).",
    source: "Lecture 06 (Slides 4, 6, 10, 14, 19)"
  },
  {
    id: 25,
    topicId: "L06",
    question: "Which is an example of an IT control?",
    options: [
      { key: "A", text: "Delete all audit records" },
      { key: "B", text: "Require authorization before granting system access" },
      { key: "C", text: "Allow unrestricted access" },
      { key: "D", text: "Disable all reviews" }
    ],
    answer: "B",
    explanation: "Requiring authorization before granting system access is a core security control (COBIT DS5 – Ensure systems security) that protects Confidentiality against unauthorized disclosure.",
    explanationVi: "Yêu cầu phê duyệt/phân quyền trước khi cấp quyền truy cập hệ thống là một biện pháp kiểm soát CNTT quan trọng (thuộc DS5 và tiêu chí Confidentiality trong COBIT).",
    source: "Lecture 06 (Slides 10–11, 22)"
  },

  // Lecture 07 – ISO 9000
  {
    id: 26,
    topicId: "L07",
    question: "What is the main focus of the ISO 9000 family?",
    options: [
      { key: "A", text: "Computer graphics" },
      { key: "B", text: "Quality management systems" },
      { key: "C", text: "Network routing" },
      { key: "D", text: "Programming syntax" }
    ],
    answer: "B",
    explanation: "The ISO 9000 family defines the framework and required elements of an effective Quality Management System (QMS), applicable to any organization.",
    explanationVi: "Họ tiêu chuẩn ISO 9000 tập trung vào Hệ thống quản lý chất lượng (Quality Management Systems – QMS).",
    source: "Lecture 07 (Slides 2, 9, 13–14)"
  },
  {
    id: 27,
    topicId: "L07",
    question: "Which standard specifies certifiable quality management system requirements?",
    options: [
      { key: "A", text: "ISO 9001" },
      { key: "B", text: "ISO 31000" },
      { key: "C", text: "ISO 9000" },
      { key: "D", text: "ISO 9004" }
    ],
    answer: "A",
    explanation: "ISO 9001 specifies the requirements for a Quality Management System and is the ONLY standard in the ISO 9000 family that can be used for certification.",
    explanationVi: "ISO 9001 quy định các yêu cầu cụ thể cho QMS và là tiêu chuẩn duy nhất trong họ ISO 9000 được dùng để cấp chứng nhận (certification).",
    source: "Lecture 07 (Slides 9, 14)"
  },
  {
    id: 28,
    topicId: "L07",
    question: "What is a key quality management principle?",
    options: [
      { key: "A", text: "Avoiding feedback" },
      { key: "B", text: "Customer focus" },
      { key: "C", text: "Ignoring evidence" },
      { key: "D", text: "Removing accountability" }
    ],
    answer: "B",
    explanation: "Quality management in ISO 9000 centers on satisfying customer quality requirements and enhancing customer satisfaction (Customer focus).",
    explanationVi: "Hướng vào khách hàng (Customer focus) là nguyên tắc cốt lõi của quản lý chất lượng trong ISO 9000 — đảm bảo thỏa mãn yêu cầu và nâng cao sự hài lòng của khách hàng.",
    source: "Lecture 07 (Slides 3–4)"
  },
  {
    id: 29,
    topicId: "L07",
    question: "Why conduct an internal quality audit?",
    options: [
      { key: "A", text: "To replace all testing" },
      { key: "B", text: "To avoid documenting findings" },
      { key: "C", text: "To guarantee no defects forever" },
      { key: "D", text: "To evaluate conformity and identify improvement opportunities" }
    ],
    answer: "D",
    explanation: "Internal Quality Audits are an essential ISO 9000 element used to verify whether processes conform to quality system requirements and to identify opportunities for continual improvement.",
    explanationVi: "Đánh giá chất lượng nội bộ (Internal quality audit) nhằm kiểm tra mức độ tuân thủ quy trình/tiêu chuẩn và phát hiện cơ hội cải tiến liên tục.",
    source: "Lecture 07 (Slides 9, 14–15)"
  },
  {
    id: 30,
    topicId: "L07",
    question: "What is the purpose of corrective action?",
    options: [
      { key: "A", text: "Hide a defect" },
      { key: "B", text: "Eliminate the cause of a nonconformity to prevent recurrence" },
      { key: "C", text: "Ignore a complaint" },
      { key: "D", text: "Increase unnecessary work" }
    ],
    answer: "B",
    explanation: "Corrective Action (paired with Control of Non-conforming Product in ISO 9000 and Causal Analysis in CMMI) addresses and eliminates the root cause of a nonconformity so it does not recur.",
    explanationVi: "Hành động khắc phục (Corrective action) nhằm loại bỏ nguyên nhân gây ra sự không phù hợp/lỗi để ngăn chặn lỗi tái diễn.",
    source: "Lecture 07 (Slide 15), Lecture 04 (Slide 27)",
    externalNote: "Slide 15 liệt kê Corrective Action là thành phần cốt lõi của ISO 9000; định nghĩa đầy đủ 'loại bỏ nguyên nhân sự không phù hợp để tránh tái diễn' theo chuẩn ISO 9000."
  },

  // Lecture 08 – Six Sigma
  {
    id: 31,
    topicId: "L08",
    question: "What is the main objective of Six Sigma?",
    options: [
      { key: "A", text: "Increase process variation" },
      { key: "B", text: "Increase rework" },
      { key: "C", text: "Remove all data collection" },
      { key: "D", text: "Reduce defects and process variation" }
    ],
    answer: "D",
    explanation: "Six Sigma's basic premise is 'Variation is the Enemy'; its main objective is to remove defects (targeting ≤ 3.4 PPM) and minimize process variation.",
    explanationVi: "Mục tiêu chính của Six Sigma là loại bỏ lỗi (hướng tới ≤ 3,4 lỗi/1 triệu cơ hội) và giảm thiểu sự biến động (variation) của quy trình.",
    source: "Lecture 08 (Slides 3, 8, 25)"
  },
  {
    id: 32,
    topicId: "L08",
    question: "What does the D in DMAIC represent?",
    options: [
      { key: "A", text: "Design" },
      { key: "B", text: "Deploy" },
      { key: "C", text: "Define" },
      { key: "D", text: "Delete" }
    ],
    answer: "C",
    explanation: "DMAIC stands for Define, Measure, Analyze, Improve, Control — so 'D' represents Define.",
    explanationVi: "DMAIC là viết tắt của Define – Measure – Analyze – Improve – Control, do đó chữ D là Define (Xác định).",
    source: "Lecture 08 (Slides 9, 11)"
  },
  {
    id: 33,
    topicId: "L08",
    question: "In which DMAIC phase is baseline performance collected?",
    options: [
      { key: "A", text: "Improve" },
      { key: "B", text: "Define" },
      { key: "C", text: "Control" },
      { key: "D", text: "Measure" }
    ],
    answer: "D",
    explanation: "In the Measure phase, the team validates the measurement system, collects baseline data (OVs & IVs / queues), and calculates current process capability.",
    explanationVi: "Giai đoạn Measure (Đo lường) thu thập dữ liệu hiệu suất cơ sở (baseline), đánh giá độ tin cậy hệ thống đo và tính toán năng lực quy trình hiện tại.",
    source: "Lecture 08 (Slides 10, 12)"
  },
  {
    id: 34,
    topicId: "L08",
    question: "Which DMAIC phase investigates root causes?",
    options: [
      { key: "A", text: "Analyze" },
      { key: "B", text: "Define" },
      { key: "C", text: "Control" },
      { key: "D", text: "Improve" }
    ],
    answer: "A",
    explanation: "The Analyze phase investigates root causes using tools such as Pareto charts, Cause & Effect diagrams, brainstorming, FMEA, DOE, and ANOVA to find critical Xs (KPIVs).",
    explanationVi: "Giai đoạn Analyze (Phân tích) đi tìm nguyên nhân gốc rễ (Root Cause) bằng biểu đồ Pareto, nhân quả (C&E), FMEA, ANOVA...",
    source: "Lecture 08 (Slides 10, 13)"
  },
  {
    id: 35,
    topicId: "L08",
    question: "Which DMAIC phase helps sustain improvements?",
    options: [
      { key: "A", text: "Measure" },
      { key: "B", text: "Define" },
      { key: "C", text: "Analyze" },
      { key: "D", text: "Control" }
    ],
    answer: "D",
    explanation: "The Control phase sustains improvements long-term through process documentation (standard work), mistake-proofing, ongoing measurement controls, and visual controls.",
    explanationVi: "Giai đoạn Control (Kiểm soát) duy trì bền vững thành quả cải tiến nhờ tài liệu chuẩn, chống sai lỗi (mistake-proofing), đo lường liên tục và quản lý trực quan.",
    source: "Lecture 08 (Slides 10, 15, 20)"
  },

  // Step 1 – Organize and Prioritize
  {
    id: 36,
    topicId: "S01",
    question: "What should a team do first when organizing improvement work?",
    options: [
      { key: "A", text: "Implement random changes" },
      { key: "B", text: "Purchase tools without analysis" },
      { key: "C", text: "Stop collecting feedback" },
      { key: "D", text: "Identify objectives, stakeholders and process issues" }
    ],
    answer: "D",
    explanation: "Following ODA and IDEAL Initiating/Diagnosing guidance, a team must first identify business goals/objectives, involve stakeholders, and understand current process issues before changing anything.",
    explanationVi: "Theo hướng dẫn ODA và IDEAL, bước đầu tiên là xác định mục tiêu kinh doanh, các bên liên quan và các vấn đề quy trình hiện tại (tránh thay đổi mù quáng).",
    source: "Lecture 09 (Slides 13, 15, 20–22)"
  },
  {
    id: 37,
    topicId: "S01",
    question: "Which criteria help prioritize improvement opportunities?",
    options: [
      { key: "A", text: "Employee names" },
      { key: "B", text: "Business impact and implementation effort" },
      { key: "C", text: "Office location" },
      { key: "D", text: "Alphabetical order only" }
    ],
    answer: "B",
    explanation: "Opportunities are evaluated and prioritized by comparing Business Impact (value, quality, cost, strategic drivers) against Implementation Effort and Risk (starting with high-payoff 'low hanging fruit').",
    explanationVi: "Các cơ hội cải tiến được ưu tiên dựa trên Tác động kinh doanh (Business impact) so với Công sức/Nguồn lực triển khai (Implementation effort) và rủi ro.",
    source: "Lecture 08 (Slides 16–17), Lecture 09 (Slide 15), Lecture 11 (Slide 19)"
  },

  // Step 2 – Design a Process
  {
    id: 38,
    topicId: "S02",
    question: "What should a process design clearly define?",
    options: [
      { key: "A", text: "Only the software price" },
      { key: "B", text: "Activities, roles, inputs and outputs" },
      { key: "C", text: "Only the project name" },
      { key: "D", text: "Only the office location" }
    ],
    answer: "B",
    explanation: "Process design models (such as IDEF0, ETVX, and process model elements) clearly define activities/tasks, responsible roles (mechanisms), inputs/entry criteria, outputs/deliverables, and controls.",
    explanationVi: "Thiết kế quy trình (IDEF0, ETVX, Process Models) phải xác định rõ hoạt động/tác vụ, vai trò thực hiện, đầu vào và đầu ra.",
    source: "Lecture 10 (Slides 9, 26), Lecture 04 (Slides 13–15)"
  },
  {
    id: 39,
    topicId: "S02",
    question: "Which tool helps visualize the sequence of process activities?",
    options: [
      { key: "A", text: "Payroll report" },
      { key: "B", text: "Invoice" },
      { key: "C", text: "Flowchart" },
      { key: "D", text: "Contact list" }
    ],
    answer: "C",
    explanation: "Flowcharts (listed alongside IDEF, ETVX, DFDs, and Activity Networks) visually depict the sequence and logic of process activities.",
    explanationVi: "Lưu đồ (Flowchart) là công cụ trực quan hóa trình tự các hoạt động trong quy trình (được liệt kê cùng IDEF, ETVX, DFD ở Lecture 10).",
    source: "Lecture 10 (Slide 4), Lecture 09 (Slides 18–19)"
  },

  // Step 3 – Assess a Software Process
  {
    id: 40,
    topicId: "S03",
    question: "What is the purpose of process assessment?",
    options: [
      { key: "A", text: "Remove all documentation" },
      { key: "B", text: "Hide process problems" },
      { key: "C", text: "Avoid stakeholder involvement" },
      { key: "D", text: "Identify strengths, weaknesses and gaps" }
    ],
    answer: "D",
    explanation: "Process assessment benchmarks current processes against best practices to identify strengths, weaknesses, performance gaps, and high-payoff improvement opportunities.",
    explanationVi: "Đánh giá quy trình nhằm xác định điểm mạnh, điểm yếu và khoảng trống (gaps) so với các thực hành tốt nhất để lập kế hoạch cải tiến.",
    source: "Lecture 11 (Slides 4, 7–9, 19)"
  },
  {
    id: 41,
    topicId: "S03",
    question: "Which is useful evidence for a process assessment?",
    options: [
      { key: "A", text: "Random numbers" },
      { key: "B", text: "Unrelated advertisements" },
      { key: "C", text: "Project records and interviews" },
      { key: "D", text: "Unsupported guesses" }
    ],
    answer: "C",
    explanation: "During Stage 3 (Assessment), assessors gather objective evidence by conducting interviews with participants and studying project documentation/records.",
    explanationVi: "Trong bước thu thập thông tin đánh giá (Stage 3), bằng chứng khách quan đến từ phỏng vấn nhân sự (interviews) và xem xét hồ sơ/tài liệu dự án (project records/documentation).",
    source: "Lecture 11 (Slide 18)"
  },

  // Step 4 – Develop an Improvement Plan
  {
    id: 42,
    topicId: "S04",
    question: "What should an improvement plan include?",
    options: [
      { key: "A", text: "Only a list of complaints" },
      { key: "B", text: "Only a project logo" },
      { key: "C", text: "Actions, owners, deadlines and success measures" },
      { key: "D", text: "Unassigned tasks without dates" }
    ],
    answer: "C",
    explanation: "An effective improvement plan defines specific actions, responsible owners ('process doers'), realistic deadlines/milestones, and aligned measurable success targets (SMART-Q).",
    explanationVi: "Kế hoạch cải tiến phải bao gồm: hành động cụ thể, người chịu trách nhiệm (owners), thời hạn/mốc thời gian (deadlines) và thước đo thành công (success measures theo SMART-Q).",
    source: "Lecture 12 (Slides 5, 7–15), Lecture 08 (Slide 21), Lecture 11 (Slides 10, 19)"
  },
  {
    id: 43,
    topicId: "S04",
    question: "Which is a measurable improvement objective?",
    options: [
      { key: "A", text: "Avoid all deadlines" },
      { key: "B", text: "Reduce escaped defects by 20% within three months" },
      { key: "C", text: "Make everything better someday" },
      { key: "D", text: "Improve without collecting data" }
    ],
    answer: "B",
    explanation: "'Reduce escaped defects by 20% within three months' meets SMART-Q criteria: it is Specific, Measurable (20%), and Timed (within three months).",
    explanationVi: "'Giảm 20% lỗi lọt ra sau phát hành trong vòng 3 tháng' đáp ứng đúng khung SMART-Q: Cụ thể (Specific), Đo lường được (20%), và Có thời hạn rõ ràng (3 tháng).",
    source: "Lecture 12 (Slides 7–13, 15)"
  },

  // Step 5 – Measure Improvement and Progress
  {
    id: 44,
    topicId: "S05",
    question: "How can a team evaluate whether an improvement worked?",
    options: [
      { key: "A", text: "Ignore previous performance" },
      { key: "B", text: "Count meetings only" },
      { key: "C", text: "Compare current metrics with the baseline and target" },
      { key: "D", text: "Change metrics after every result" }
    ],
    answer: "C",
    explanation: "Teams evaluate improvement effectiveness by comparing current ('after') metrics against the pre-change baseline and the planned target/objectives.",
    explanationVi: "Nhóm đánh giá hiệu quả cải tiến bằng cách so sánh các chỉ số hiện tại (sau cải tiến) với đường cơ sở (baseline) và mục tiêu (target) đã đề ra.",
    source: "Lecture 13 (Slides 13, 18–19), Lecture 12 (Slides 15–16), Lecture 09 (Slide 19)"
  },
  {
    id: 45,
    topicId: "S05",
    question: "Which metric measures the proportion of defects found after release?",
    options: [
      { key: "A", text: "Number of office desks" },
      { key: "B", text: "Number of developers" },
      { key: "C", text: "Escaped defect percentage" },
      { key: "D", text: "Project name length" }
    ],
    answer: "C",
    explanation: "Escaped defect percentage tracks the proportion of total defects that were not caught before release and were instead reported by end users after release.",
    explanationVi: "Tỷ lệ lỗi lọt ra sau phát hành (Escaped defect percentage) đo lường tỷ lệ lỗi bị bỏ sót trước khi phát hành và do người dùng cuối phát hiện sau khi bàn giao.",
    source: "Lecture 13 (Slides 15, 17)",
    externalNote: "Slide 15 & 17 phân biệt 'Errors uncovered before release' và 'Defects delivered to and reported by end users'; thuật ngữ 'Escaped defect percentage' là tên gọi chuẩn cho tỷ lệ này."
  }
];
