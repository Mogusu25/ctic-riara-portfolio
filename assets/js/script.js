
"use strict";

/* ==========================================
   STEPHEN MAIKARA MOGUSU
   CTIC PROFESSIONAL LEARNING PORTFOLIO
========================================== */


/* ==========================================
   1. COURSE UNIT INFORMATION
========================================== */

const units = {

  bnc: {
    title: "British National Curriculum",
    code: "Unit 5112",

    summary: "This unit has helped me consider how a curriculum can prepare learners for life beyond school. The Group 3B presentation on learning and employability skills connects classroom learning with the skills needed for further study, work and participation in society.",

    points: [
      "Learning skills: critical thinking, research and inquiry, problem-solving, creativity, organising information and reflection.",
      "Employability skills: communication, teamwork, reliability, time management, digital competence, initiative and adaptability.",
      "Teaching approaches: active learning, project-based learning, problem-based learning, collaborative tasks and real-life scenarios.",
      "My application: design Computing and ICT activities where learners investigate a problem, work together, explain their choices and reflect on the quality of their solution."
    ],

    evidence: "Linking Learning Skills to Employability Skills (Group 3B, PowerPoint) and the School Sports Day Framework (Word document) as an example of planning, teamwork, communication, participation and post-event reflection."
  },


  ict: {
    title: "ICT Applications in Education",
    code: "Unit 5115",

    summary: "The work uploaded for this unit demonstrates practical use of Python to introduce how information is represented and handled in a programming language. It moves from recognising data types to choosing suitable structures and converting values for a task.",

    points: [
      "Core types: int for whole numbers, float for decimal values, str for text, bool for true/false values and None for the absence of a value.",
      "Collection types: list, tuple, dictionary and set, with attention to order, mutability, key-value pairs and unique values.",
      "Programming practice: use type() to inspect a value and int(), float(), str() and bool() to convert values when needed.",
      "My application: teach coding through short demonstrations and practical challenges where learners predict, test, debug and explain program behaviour."
    ],

    evidence: "Data Types in Python (individual PowerPoint presentation). The file contains six slides covering data type families, core types, collections and conversion."
  },


  internationalism: {
    title: "Internationalism and International Education",
    code: "Unit RTIC 5111",

    summary: "This unit has challenged me to think about the kind of school culture we create and the responsibilities teachers have in a diverse society. The assignments explore cultural tolerance, cultural relativity, harmful practices, safeguarding and global citizenship.",

    points: [
      "Cultural tolerance means respecting and appreciating differences in language, belief, tradition and ways of life.",
      "Cultural relativity asks us to understand practices within their own context while recognising that practices that harm rights or safety must not be excused.",
      "Teachers have a responsibility to respond to bullying, discrimination, gender inequality and harmful practices through safeguarding and fair school procedures.",
      "My individual assignment proposes an intercultural curriculum and structured cultural contact, supported by a staged implementation plan and ways to evaluate impact."
    ],

    evidence: "Internationalism and International Education (Group 3B PowerPoint) and Building Culturally Tolerant Citizens of the World (individual PowerPoint assignment)."
  },


  igcse: {
    title: "International General Certificate of Secondary Education",
    code: "Course unit · code to confirm",

    summary: "This section records the IGCSE strand shown on my Riara University course dashboard. It focuses on understanding an international secondary qualification and the relationship between syllabus expectations, teaching, assessment and learner preparation. The uploaded evidence did not include a dedicated IGCSE assignment, so this overview is intentionally kept at course level.",

    points: [
      "Read and interpret a subject syllabus so that learning outcomes, content and assessment expectations are clear.",
      "Plan teaching sequences that build subject knowledge, understanding, application and examination skills over time.",
      "Use formative assessment and feedback to identify misconceptions and help learners improve before formal assessment.",
      "My next step: add the specific IGCSE syllabus, subject examples, assessment objectives and any course assignment once those materials are available."
    ],

    evidence: "Course dashboard confirmation only. No IGCSE-specific PowerPoint or written assignment was present in the uploaded evidence folder."
  },


  pedagogy: {
    title: "Learner-Centred Pedagogy and Practicum",
    code: "Unit 5116",

    summary: "This unit has been particularly important in examining the difference between saying a lesson is learner-centred and actually creating opportunities for learners to participate, make decisions and take responsibility. The uploaded work addresses observation, mentoring, ADHD, assistive technology and ethical use of digital tools.",

    points: [
      "Observation and mentoring: the group checklist uses 17 observable indicators across six areas, with a maximum score of 34, to evaluate classroom practice and guide feedback.",
      "Inclusive education: understand ADHD-related needs without labelling learners as careless or undisciplined; use clear routines, manageable instructions, supportive feedback and appropriate movement opportunities.",
      "Assistive technology: screen readers such as VoiceOver and TalkBack, and reading supports that can help learners with visual impairment or dyslexia access learning.",
      "Ethical technology: protect learner data, address digital equity and accessibility, and develop a classroom digital citizenship code with learners.",
      "My application: use a variety of participation structures, check for understanding, adapt resources and evaluate whether every learner can access the task."
    ],

    evidence: "Understanding ADHD; Assistive Technologies and Ethical Use of Technology; and Observing Learner-Centred Teaching: Weaknesses, Observation Checklist and Mentoring."
  },


  ib: {
    title: "International Baccalaureate",
    code: "Course unit · code to confirm",

    summary: "The uploaded Group 3B presentation explores intercultural understanding and respect as foundations for a more peaceful world. It connects diversity with classroom practice and the development of responsible global citizens.",

    points: [
      "Intercultural understanding involves recognising how cultural backgrounds shape people's experiences, beliefs and ways of life.",
      "Respect supports peaceful coexistence, knowledge sharing, respectful conflict resolution, equality and inclusion.",
      "Classroom examples include cultural presentations, collaborative inquiry, sharing local knowledge and listening to different perspectives.",
      "My application: create learning opportunities where learners compare viewpoints respectfully, ask thoughtful questions and connect local issues with global concerns."
    ],

    evidence: "Intercultural Understanding and Respect: Building a Better and More Peaceful World (Group 3B PowerPoint). The uploaded material does not state a confirmed IB unit code."
  }

};


/* ==========================================
   2. TWELVE WEEKLY REFLECTIONS
========================================== */

const reflections = [

  {
    week: "WEEK 01 · BEGINNING THE PROGRAMME",
    title: "Starting the journey",

    paragraphs: [
      "Beginning the CTIC programme has encouraged me to look more closely at what it means to teach within an international curriculum. I came into the course with practical ICT and Computing experience, but I recognise that subject knowledge alone does not automatically make learning meaningful. I need to understand the curriculum, the learner and the purpose behind each learning activity.",

      "My first goal is to connect the ideas from the course to real classroom decisions. I want to become more intentional about planning, assessment, inclusion and reflection rather than relying only on familiar teaching routines."
    ],

    prompt: "Which teaching habit do I most need to rethink as I progress through the programme?"
  },


  {
    week: "WEEK 02 · BRITISH NATIONAL CURRICULUM",
    title: "Curriculum should prepare learners for life",

    paragraphs: [
      "The British National Curriculum unit helped me think beyond the coverage of topics. The discussion on learning skills and employability skills showed that learners need opportunities to communicate, collaborate, solve problems, manage time and adapt to new situations.",

      "In Computing, I can make these skills visible by giving learners a practical challenge that requires them to plan, create, test and present a solution. This gives the subject a purpose beyond completing an exercise."
    ],

    prompt: "How can I make the skills learners practise in a lesson visible and assessable?"
  },


  {
    week: "WEEK 03 · LEARNING SKILLS & EMPLOYABILITY",
    title: "Making learning relevant",

    paragraphs: [
      "I have reflected on the connection between classroom learning and real-life expectations. A learner may understand a concept but still need practice explaining an idea, listening to others, sharing responsibility and responding to feedback.",

      "The Sports Day framework also reminded me that learning takes place through planning and participation in school life. Clear roles, teamwork, safety arrangements and post-event reflection are all opportunities for learners to develop transferable skills."
    ],

    prompt: "Which real-life task could help learners practise more than one employability skill?"
  },


  {
    week: "WEEK 04 · ICT APPLICATIONS IN EDUCATION",
    title: "Technology should serve learning",

    paragraphs: [
      "The ICT Applications unit has reinforced the importance of choosing technology for a clear learning purpose. Digital tools can help learners investigate ideas, practise skills and create products, but their use should be connected to the intended learning outcome.",

      "I have also considered how a teacher's role changes when learners use technology. I need to guide, model responsible use, check understanding and make sure that technology does not become a distraction or a barrier."
    ],

    prompt: "What is the learning purpose behind the digital tool I choose for a lesson?"
  },


  {
    week: "WEEK 05 · PYTHON & COMPUTATIONAL THINKING",
    title: "Small programming concepts build confidence",

    paragraphs: [
      "Preparing the Python data types presentation helped me organise programming concepts into manageable steps. Learners need to distinguish whole numbers, decimal numbers, text and Boolean values before using them confidently in larger programs.",

      "I want to use short demonstrations followed by practical experimentation. Asking learners to predict the output, run the code and explain any difference can build understanding more effectively than asking them to copy code without discussion."
    ],

    prompt: "How can I help learners explain why a program behaves in a particular way?"
  },


  {
    week: "WEEK 06 · IGCSE",
    title: "Teaching with syllabus and assessment in mind",

    paragraphs: [
      "The IGCSE strand has drawn my attention to the importance of understanding the qualification pathway and the expectations set out in a subject syllabus. Planning should connect the content to the intended outcomes and the ways learners will demonstrate their understanding.",

      "I want to strengthen my ability to interpret syllabus requirements, plan progression and use assessment information to identify gaps. This section will be developed further as I add the specific IGCSE notes and assignments from the course."
    ],

    prompt: "Which syllabus outcomes and assessment objectives should guide my next unit plan?"
  },


  {
    week: "WEEK 07 · INTERNATIONALISM",
    title: "Respecting difference is part of teaching",

    paragraphs: [
      "The Internationalism unit made me reflect on how culture influences identity, communication and relationships. A classroom brings together learners with different experiences, languages and beliefs, so teachers need to create an environment where difference is respected.",

      "I have also considered the difference between understanding a cultural practice and accepting harm. Respect for culture must go together with safeguarding, fairness and the protection of learners' rights."
    ],

    prompt: "How do my classroom examples and resources represent different perspectives?"
  },


  {
    week: "WEEK 08 · INTERNATIONAL BACCALAUREATE",
    title: "Helping learners see beyond one viewpoint",

    paragraphs: [
      "The work on intercultural understanding and respect showed how learning can prepare learners to participate in a diverse world. Listening to different perspectives, sharing knowledge and resolving disagreements respectfully are important parts of education.",

      "I can apply this by using questions that invite learners to compare viewpoints and explain their reasoning. A classroom discussion should not simply reward the loudest voice; it should make room for thoughtful contributions from different learners."
    ],

    prompt: "What classroom routine can help learners listen to and build on different viewpoints?"
  },


  {
    week: "WEEK 09 · LEARNER-CENTRED PEDAGOGY",
    title: "Participation is more than being present",

    paragraphs: [
      "The learner-centred teaching assignment challenged me to look at what learners actually do during a lesson. A teacher may describe a lesson as learner-centred, but if learners mainly listen and copy notes, opportunities for decision-making and active participation may be limited.",

      "The observation checklist offered a practical way to look for evidence of engagement, collaboration, critical thinking and assessment. I want to use observation as a tool for improvement rather than as a way of judging a teacher."
    ],

    prompt: "What evidence would show that learners are actively thinking and taking responsibility?"
  },


  {
    week: "WEEK 10 · INCLUSION & ADHD",
    title: "Understanding behaviour before responding",

    paragraphs: [
      "The ADHD assignment reminded me that behaviour should be understood in context. Difficulty sustaining attention, waiting, organising tasks or following several instructions does not automatically mean that a learner is careless or deliberately disruptive.",

      "As a teacher, I need to avoid labels and consider supportive strategies such as clear instructions, predictable routines, shorter task stages, positive feedback and appropriate opportunities for movement. Support should preserve the learner's dignity and sense of belonging."
    ],

    prompt: "How can I respond to a learning need without labelling or embarrassing a learner?"
  },


  {
    week: "WEEK 11 · ASSISTIVE TECHNOLOGY & ETHICS",
    title: "Access, privacy and responsibility",

    paragraphs: [
      "The assistive technology assignment helped me recognise that digital inclusion requires more than providing devices. Learners may need screen readers, reading support, accessible formats or alternative ways to participate. The tool must match the learner's needs and the learning task.",

      "I have also reflected on privacy, digital equity and responsible use. Teachers need to consider what information an application collects, whether all learners can access it and how learners can be involved in creating a safe digital citizenship code."
    ],

    prompt: "What accessibility and privacy checks should I make before introducing a digital tool?"
  },


  {
    week: "WEEK 12 · SYNTHESIS & NEXT STEPS",
    title: "Bringing the learning together",

    paragraphs: [
      "Looking across the six course units, I can see that effective international curriculum teaching requires a combination of curriculum understanding, subject knowledge, thoughtful use of technology, cultural awareness and inclusive pedagogy. These areas are connected rather than separate.",

      "My next step is to keep testing the ideas in my classroom, collect evidence of learner participation and progress, seek feedback and reflect on what needs to change. I see this portfolio as a record of development, not simply a final collection of files."
    ],

    prompt: "What specific change will I make in my next teaching sequence, and how will I know whether it helped learners?"
  }

];


/* ==========================================
   3. POWERPOINT PRESENTATION RECORDS
========================================== */

const decks = [

  {
    title: "Linking Learning Skills to Employability Skills",
    folder: "evidence/previews/01-5112-group-3b-assignment",
    slides: 14
  },

  {
    title: "Data Types in Python",
    folder: "evidence/previews/02-5115-ict-application-assignment",
    slides: 6
  },

  {
    title: "Understanding ADHD",
    folder: "evidence/previews/03-group-3-adhd-assignment",
    slides: 14
  },

  {
    title: "Assistive Technologies and Ethical Use of Technology",
    folder: "evidence/previews/04-group-3b-5116-assignment",
    slides: 14
  },

  {
    title: "Internationalism and International Education",
    folder: "evidence/previews/05-group-3b-ctic-5111-assignment",
    slides: 16
  },

  {
    title: "Observing Learner-Centred Teaching",
    folder: "evidence/previews/06-group-3b-learner-centred-teaching",
    slides: 13
  },

  {
    title: "Group 3B Member Profiles",
    folder: "evidence/previews/07-group-3b-member-profiles",
    slides: 17
  },

  {
    title: "Meet Our Group – EPL",
    folder: "evidence/previews/08-group-3b-members",
    slides: 20
  },

  {
    title: "Intercultural Understanding and Respect",
    folder: "evidence/previews/09-ib-groupwork-1",
    slides: 10
  },

  {
    title: "Building Culturally Tolerant Citizens of the World",
    folder: "evidence/previews/10-maikara-mogusu-rtic5111-individual-assignment-2",
    slides: 8
  }

];


/* ==========================================
   4. EXPAND COURSE UNIT DESCRIPTIONS
========================================== */

const unitDetail = document.getElementById("unitDetail");
const unitButtons = document.querySelectorAll(".unit-open");

unitButtons.forEach(button => {

  button.addEventListener("click", () => {

    const item = units[button.dataset.unit];

    if (!item || !unitDetail) return;

    const isOpen = button.getAttribute("aria-expanded") === "true";

    unitButtons.forEach(unitButton => {
      unitButton.setAttribute("aria-expanded", "false");
      unitButton.querySelector("span").textContent = "+";
    });

    if (isOpen) {
      unitDetail.hidden = true;
      unitDetail.innerHTML = "";
      return;
    }

    button.setAttribute("aria-expanded", "true");
    button.querySelector("span").textContent = "-";

    unitDetail.innerHTML = `

      <div class="unit-detail-content">

        <div>

          <p class="eyebrow">${item.code}</p>

          <h3>${item.title}</h3>

          <p>${item.summary}</p>

          <ul>
            ${item.points.map(point => `<li>${point}</li>`).join("")}
          </ul>

        </div>


        <div class="detail-evidence">

          <b>CONNECTED LEARNING EVIDENCE</b>

          <p>${item.evidence}</p>

        </div>

      </div>

    `;

    unitDetail.hidden = false;
    unitDetail.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

});


/* ==========================================
   5. WEEKLY REFLECTION DISPLAY
========================================== */

const reflectionPanel = document.getElementById("reflectionPanel");

function showReflection(index) {

  const item = reflections[index];

  if (!item || !reflectionPanel) return;

  reflectionPanel.innerHTML = `

    <p class="reflection-week">${item.week}</p>

    <h3>${item.title}</h3>

    ${item.paragraphs.map(p => `<p>${p}</p>`).join("")}

    <div class="reflection-prompt">

      <b>Question to revisit</b>

      <span>${item.prompt}</span>

    </div>

  `;


  document.querySelectorAll(".reflection-tab").forEach((tab, i) => {

    tab.classList.toggle("active", i === index);

  });

}


document.querySelectorAll(".reflection-tab").forEach(tab => {

  tab.addEventListener("click", () => {

    showReflection(Number(tab.dataset.week));

  });

});


/* ==========================================
   6. EVIDENCE FILTERING
========================================== */

document.querySelectorAll(".filter-btn").forEach(btn => {

  btn.addEventListener("click", () => {

    document.querySelectorAll(".filter-btn").forEach(b => {

      b.classList.toggle("active", b === btn);

    });

    const filter = btn.dataset.filter;

    document.querySelectorAll(".evidence-card").forEach(card => {

      card.hidden =
        filter !== "all" &&
        card.dataset.category !== filter;

    });

  });

});


/* ==========================================
   7. POWERPOINT SLIDE VIEWER
========================================== */

const modal = document.getElementById("slideModal");

const modalTitle = document.getElementById("modalTitle");

const slideImage = document.getElementById("slideImage");

const slideCount = document.getElementById("slideCount");

const prevSlide = document.getElementById("prevSlide");

const nextSlide = document.getElementById("nextSlide");


let currentDeck = 0;

let currentSlide = 1;


function renderSlide() {

  const deck = decks[currentDeck];

  if (!deck || !slideImage) return;

  slideImage.src =
    `${deck.folder}/slide-${String(currentSlide).padStart(2,"0")}.webp`;

  slideImage.alt =
    `${deck.title}, slide ${currentSlide}`;

  slideCount.textContent =
    `Slide ${currentSlide} of ${deck.slides}`;

  prevSlide.disabled = currentSlide === 1;

  nextSlide.disabled = currentSlide === deck.slides;

}


function openDeck(index) {

  if (!decks[index] || !modal) return;

  currentDeck = index;

  currentSlide = 1;

  modalTitle.textContent = decks[index].title;

  renderSlide();

  if (typeof modal.showModal === "function") {

    modal.showModal();

  }

}


/* OPEN PRESENTATIONS */

document.querySelectorAll(".view-slides").forEach(button => {

  button.addEventListener("click", () => {

    openDeck(Number(button.dataset.deck));

  });

});


/* PREVIOUS SLIDE */

prevSlide.addEventListener("click", () => {

  if (currentSlide > 1) {

    currentSlide--;

    renderSlide();

  }

});


/* NEXT SLIDE */

nextSlide.addEventListener("click", () => {

  if (currentSlide < decks[currentDeck].slides) {

    currentSlide++;

    renderSlide();

  }

});


/* FIRST SLIDE */

document.getElementById("firstSlide").addEventListener("click", () => {

  currentSlide = 1;

  renderSlide();

});


/* LAST SLIDE */

document.getElementById("lastSlide").addEventListener("click", () => {

  currentSlide = decks[currentDeck].slides;

  renderSlide();

});


/* CLOSE SLIDE VIEWER */

document.getElementById("modalClose").addEventListener("click", () => {

  modal.close();

});


modal.addEventListener("click", event => {

  if (event.target === modal) {

    modal.close();

  }

});


/* KEYBOARD NAVIGATION */

document.addEventListener("keydown", event => {

  if (!modal.open) return;

  if (
    event.key === "ArrowRight" &&
    currentSlide < decks[currentDeck].slides
  ) {

    currentSlide++;

    renderSlide();

  }

  if (
    event.key === "ArrowLeft" &&
    currentSlide > 1
  ) {

    currentSlide--;

    renderSlide();

  }

});


/* ==========================================
   8. MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");


menuToggle.addEventListener("click", () => {

  const open = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(open)
  );

  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = open ? "×" : "☰";

});


mainNav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open navigation");

    menuToggle.textContent = "☰";

  });

});


/* ==========================================
   9. IMAGE LOADING CHECK
========================================== */

document.querySelectorAll("img").forEach(image => {

  image.addEventListener("error", () => {

    console.error(
      "Image not found. Check the file path:",
      image.getAttribute("src")
    );

  });

  image.addEventListener("load", () => {

    console.log(
      "Image loaded successfully:",
      image.getAttribute("src")
    );

  });

});


/* ==========================================
   10. PORTFOLIO INITIALISATION
========================================== */

console.log("------------------------------------");

console.log("STEPHEN MAIKARA MOGUSU");

console.log("CTIC PROFESSIONAL LEARNING PORTFOLIO");

console.log("Six course units loaded.");

console.log("Twelve weekly reflections loaded.");

console.log("Ten PowerPoint presentations registered.");

console.log("Portfolio JavaScript initialised.");

console.log("------------------------------------");
