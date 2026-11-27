// =========================================
// Student Toolkit - script.js
// 필수 A~C + 선택 A~E 기능 구현
// =========================================


// =========================================
// 공통 함수
// =========================================

// 배열 순서를 무작위로 섞는다 (피셔-예이츠 셔플)
// 맨 뒤 자리부터 앞으로 오면서, 그 자리와 앞쪽의 아무 자리를 바꾼다
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); // 0 ~ i 중 랜덤
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}


// =========================================
// 1. 글자 수 계산기
// =========================================
const charText = document.querySelector("#charText");
const charLimit = document.querySelector("#charLimit");
const charExcludeSpace = document.querySelector("#charExcludeSpace");
const charResetBtn = document.querySelector("#charResetBtn");
const charCount = document.querySelector("#charCount");
const charLimitInfo = document.querySelector("#charLimitInfo");

// 처음 안내 문구를 저장해 둔다 (초기화할 때 다시 보여 주기 위해)
const charDefaultInfo = charLimitInfo.textContent;

function updateCharCount() {
  let text = charText.value;
  let mode = "공백 포함";

  // 체크박스를 선택했으면 공백(띄어쓰기, 줄바꿈, 탭)을 모두 지운 뒤 센다
  if (charExcludeSpace.checked) {
    text = text.replace(/\s/g, "");
    mode = "공백 제외";
  }

  const count = text.length;
  const limit = Number(charLimit.value);

  charCount.textContent = count;
  charLimitInfo.classList.remove("is-error");

  if (charText.value === "" && charLimit.value === "") {
    // 아무것도 입력하지 않은 상태
    charLimitInfo.textContent = charDefaultInfo;
  } else if (limit > 0) {
    // 목표 글자 수를 입력한 경우
    if (count <= limit) {
      charLimitInfo.textContent = `${mode} 기준 · 목표까지 ${limit - count}자 남았어요.`;
    } else {
      charLimitInfo.textContent = `${mode} 기준 · 목표보다 ${count - limit}자 많아요.`;
      charLimitInfo.classList.add("is-error");
    }
  } else {
    charLimitInfo.textContent = `${mode} 기준이에요.`;
  }
}

// 글을 입력할 때마다 실시간으로 계산
charText.addEventListener("input", updateCharCount);

// 목표 글자 수를 바꿔도 다시 계산
charLimit.addEventListener("input", updateCharCount);

// 공백 제외 체크박스를 선택하거나 해제하면 다시 계산
charExcludeSpace.addEventListener("change", updateCharCount);

// 초기화 버튼
charResetBtn.addEventListener("click", function() {
  charText.value = "";
  charLimit.value = "";
  charExcludeSpace.checked = false;
  updateCharCount();
});


// =========================================
// 2. D-day 계산기
// =========================================
const ddayTitle = document.querySelector("#ddayTitle");
const ddayDate = document.querySelector("#ddayDate");
const ddayCalcBtn = document.querySelector("#ddayCalcBtn");
const ddayResetBtn = document.querySelector("#ddayResetBtn");
const ddayCount = document.querySelector("#ddayCount");
const ddayInfo = document.querySelector("#ddayInfo");

const ddayDefaultInfo = ddayInfo.textContent;
const ONE_DAY = 24 * 60 * 60 * 1000; // 하루를 밀리초(1/1000초)로 나타낸 값

// 오늘 날짜(한국 시간)를 "그날 0시" 기준 숫자로 만든다
// 컴퓨터의 시간대 설정과 상관없이 항상 한국 날짜로 계산하기 위해
// UTC 시간에 9시간을 더한 뒤 연·월·일만 꺼내 쓴다
function getTodayKST() {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  return Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate());
}

// "2026-12-18" 같은 날짜 문자열을 같은 기준(그날 0시)의 숫자로 만든다
function toDateNumber(value) {
  const parts = value.split("-");
  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1; // Date에서 월은 0부터 시작 (1월 = 0)
  const day = Number(parts[2]);
  return Date.UTC(year, month, day);
}

function updateDday() {
  ddayInfo.classList.remove("is-error");

  // 예외 처리: 날짜를 선택하지 않았을 때
  if (ddayDate.value === "") {
    ddayCount.textContent = "D-?";
    ddayInfo.textContent = "날짜를 먼저 선택하세요.";
    ddayInfo.classList.add("is-error");
    return;
  }

  // 두 날짜의 차이(밀리초)를 하루 길이로 나누면 며칠 차이인지 나온다
  const diff = Math.round((toDateNumber(ddayDate.value) - getTodayKST()) / ONE_DAY);

  let title = ddayTitle.value.trim();
  if (title === "") {
    title = "선택한 날짜";
  }

  if (diff > 0) {
    // 미래
    ddayCount.textContent = `D-${diff}`;
    ddayInfo.textContent = `${title}까지 ${diff}일 남았어요.`;
  } else if (diff === 0) {
    // 오늘
    ddayCount.textContent = "D-Day";
    ddayInfo.textContent = `오늘이 ${title} 당일이에요!`;
  } else {
    // 과거 (diff가 음수라서 -를 붙여 양수로 바꾼다)
    ddayCount.textContent = `D+${-diff}`;
    ddayInfo.textContent = `${title} 이후 ${-diff}일 지났어요.`;
  }
}

// 날짜를 고르면 자동으로 계산
ddayDate.addEventListener("change", updateDday);

// 계산하기 버튼 (날짜 없이 누르면 안내 문구가 나온다)
ddayCalcBtn.addEventListener("click", updateDday);

// 일정 이름을 고치면 문구도 같이 바뀌게 (날짜가 있을 때만)
ddayTitle.addEventListener("input", function() {
  if (ddayDate.value !== "") {
    updateDday();
  }
});

// 초기화 버튼
ddayResetBtn.addEventListener("click", function() {
  ddayTitle.value = "";
  ddayDate.value = "";
  ddayCount.textContent = "D-?";
  ddayInfo.textContent = ddayDefaultInfo;
  ddayInfo.classList.remove("is-error");
});


// =========================================
// 3. 랜덤 순서 정하기
// =========================================
const orderNames = document.querySelector("#orderNames");
const orderShuffleBtn = document.querySelector("#orderShuffleBtn");
const orderResetBtn = document.querySelector("#orderResetBtn");
const orderList = document.querySelector("#orderList");
const orderInfo = document.querySelector("#orderInfo");

const orderDefaultInfo = orderInfo.textContent;

orderShuffleBtn.addEventListener("click", function() {
  // 1) 한 줄씩 나눈 뒤, 앞뒤 공백을 지우고, 빈 줄은 뺀다
  const lines = orderNames.value.split("\n");
  const names = [];

  for (let i = 0; i < lines.length; i++) {
    const name = lines[i].trim();
    if (name !== "") {
      names.push(name); // 같은 이름이 있어도 그대로 넣는다
    }
  }

  // 이전 결과 지우기
  orderList.innerHTML = "";
  orderInfo.classList.remove("is-error");

  // 2) 예외 처리: 입력한 이름이 없을 때
  if (names.length === 0) {
    orderInfo.textContent = "이름을 한 줄에 한 명씩 입력하세요.";
    orderInfo.classList.add("is-error");
    return;
  }

  // 3) 순서 섞기
  shuffle(names);

  // 4) 결과 표시 (<ol> 목록이라 1번부터 번호가 자동으로 붙는다)
  for (let i = 0; i < names.length; i++) {
    const li = document.createElement("li");
    li.textContent = names[i];
    orderList.appendChild(li);
  }

  orderInfo.textContent = `${names.length}명의 순서를 정했어요. 다시 누르면 새로 섞여요.`;
});

// 지우기 버튼
orderResetBtn.addEventListener("click", function() {
  orderNames.value = "";
  orderList.innerHTML = "";
  orderInfo.textContent = orderDefaultInfo;
  orderInfo.classList.remove("is-error");
});


// =========================================
// 4. 팀 구성하기
// =========================================
const teamMembers = document.querySelector("#teamMembers");
const teamModeCount = document.querySelector("#teamModeCount");
const teamModeSize = document.querySelector("#teamModeSize");
const teamNumberLabel = document.querySelector("#teamNumberLabel");
const teamNumber = document.querySelector("#teamNumber");
const teamMakeBtn = document.querySelector("#teamMakeBtn");
const teamResetBtn = document.querySelector("#teamResetBtn");
const teamList = document.querySelector("#teamList");
const teamInfo = document.querySelector("#teamInfo");

const teamDefaultInfo = teamInfo.textContent;

// 라디오 버튼을 바꾸면 숫자 입력칸 이름도 바꾼다
function updateTeamLabel() {
  if (teamModeCount.checked) {
    teamNumberLabel.textContent = "팀 수";
  } else {
    teamNumberLabel.textContent = "팀당 인원";
  }
}

teamModeCount.addEventListener("change", updateTeamLabel);
teamModeSize.addEventListener("change", updateTeamLabel);

// 오류 메시지 표시
function showTeamError(message) {
  teamList.innerHTML = "";
  teamInfo.textContent = message;
  teamInfo.classList.add("is-error");
}

teamMakeBtn.addEventListener("click", function() {
  // 1) 이름 정리: 빈 줄은 빼고, 같은 이름은 한 번만 넣는다 (한 학생이 두 팀에 들어가지 않게)
  const lines = teamMembers.value.split("\n");
  const students = [];
  let duplicateCount = 0;

  for (let i = 0; i < lines.length; i++) {
    const name = lines[i].trim();
    if (name === "") {
      continue;
    }
    if (students.includes(name)) {
      duplicateCount++;
    } else {
      students.push(name);
    }
  }

  const number = Number(teamNumber.value);
  teamInfo.classList.remove("is-error");

  // 2) 입력값 검사
  if (students.length === 0) {
    showTeamError("학생 이름을 한 줄에 한 명씩 입력하세요.");
    return;
  }
  if (students.length < 2) {
    showTeamError("팀을 나누려면 2명 이상 입력하세요.");
    return;
  }
  if (teamNumber.value === "" || !Number.isInteger(number) || number < 1) {
    showTeamError("숫자는 1 이상의 정수로 입력하세요.");
    return;
  }

  // 3) 몇 팀을 만들지 정한다
  let teamCount;

  if (teamModeCount.checked) {
    // 팀 수 기준
    if (number > students.length) {
      showTeamError(`팀 수는 학생 수(${students.length}명)보다 많을 수 없어요.`);
      return;
    }
    teamCount = number;
  } else {
    // 팀당 인원 기준: 한 팀이 입력한 인원을 넘지 않도록 올림
    // 예) 10명, 팀당 4명 → 3팀 (4명, 3명, 3명)
    if (number > students.length) {
      showTeamError(`팀당 인원은 학생 수(${students.length}명)보다 많을 수 없어요.`);
      return;
    }
    teamCount = Math.ceil(students.length / number);
  }

  // 4) 섞은 뒤, 한 명씩 돌아가며 팀에 넣는다 → 팀끼리 인원 차이가 최대 1명
  shuffle(students);

  const teams = [];
  for (let i = 0; i < teamCount; i++) {
    teams.push([]); // 빈 팀 만들기
  }
  for (let i = 0; i < students.length; i++) {
    teams[i % teamCount].push(students[i]);
  }

  // 5) 결과 표시
  teamList.innerHTML = "";

  for (let i = 0; i < teams.length; i++) {
    const box = document.createElement("div");
    box.classList.add("team-box");

    const title = document.createElement("strong");
    title.classList.add("team-name");
    title.textContent = `${i + 1}팀 (${teams[i].length}명)`;

    const ul = document.createElement("ul");
    for (let j = 0; j < teams[i].length; j++) {
      const li = document.createElement("li");
      li.textContent = teams[i][j];
      ul.append(li);
    }

    box.append(title, ul);
    teamList.append(box);
  }

  let message = `${students.length}명을 ${teamCount}팀으로 나눴어요.`;
  if (duplicateCount > 0) {
    message += ` 중복된 이름 ${duplicateCount}개는 한 번만 넣었어요.`;
  }
  teamInfo.textContent = message;
});

// 초기화 버튼
teamResetBtn.addEventListener("click", function() {
  teamMembers.value = "";
  teamModeCount.checked = true;
  teamNumber.value = 2;
  updateTeamLabel();
  teamList.innerHTML = "";
  teamInfo.textContent = teamDefaultInfo;
  teamInfo.classList.remove("is-error");
});


// =========================================
// 5. 발표 시간 계산기
// =========================================
const presentScript = document.querySelector("#presentScript");
const presentSpeed = document.querySelector("#presentSpeed");
const presentResetBtn = document.querySelector("#presentResetBtn");
const presentTime = document.querySelector("#presentTime");
const presentChars = document.querySelector("#presentChars");

function updatePresentTime() {
  // 공백(띄어쓰기, 줄바꿈)을 뺀 글자 수
  const chars = presentScript.value.replace(/\s/g, "").length;
  const speed = Number(presentSpeed.value); // 1분에 말하는 글자 수

  // 걸리는 시간(초) = 글자 수 ÷ 분당 글자 수 × 60
  const totalSeconds = Math.round((chars / speed) * 60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  presentTime.textContent = `${minutes}분 ${seconds}초`;
  presentChars.textContent = `공백 제외 ${chars}자 · 1분에 ${speed}자 기준`;
}

// 원고를 고치면 자동 갱신
presentScript.addEventListener("input", updatePresentTime);

// 발표 속도를 바꾸면 자동 갱신
presentSpeed.addEventListener("change", updatePresentTime);

// 초기화 버튼
presentResetBtn.addEventListener("click", function() {
  presentScript.value = "";
  presentSpeed.value = "300";
  updatePresentTime();
});


// =========================================
// 6. 스톱워치
// =========================================
const swDisplay = document.querySelector("#swDisplay");
const swStartBtn = document.querySelector("#swStartBtn");
const swStopBtn = document.querySelector("#swStopBtn");
const swLapBtn = document.querySelector("#swLapBtn");
const swResetBtn = document.querySelector("#swResetBtn");
const swLapList = document.querySelector("#swLapList");
const swLapInfo = document.querySelector("#swLapInfo");

const swDefaultInfo = swLapInfo.textContent;

let swTimerId = null; // setInterval 번호 (null이면 멈춘 상태)
let swStartTime = 0;  // 마지막으로 시작 버튼을 누른 시각
let swElapsed = 0;    // 정지하기 전까지 쌓인 시간(밀리초)
let swLapCount = 0;

// 밀리초를 "분:초" 형식으로 바꾼다 (예: 65000 → "01:05")
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// 지금까지 잰 전체 시간
function getSwTime() {
  if (swTimerId === null) {
    return swElapsed;
  }
  return swElapsed + (Date.now() - swStartTime);
}

function renderSw() {
  swDisplay.textContent = formatTime(getSwTime());
}

// 시작 (정지 후 다시 누르면 이어서 측정)
swStartBtn.addEventListener("click", function() {
  // 이미 돌아가는 중이면 무시 → 여러 번 눌러도 빨라지지 않는다
  if (swTimerId !== null) {
    return;
  }
  swStartTime = Date.now();
  swTimerId = setInterval(renderSw, 200);
  swDisplay.classList.add("is-running");
});

// 정지
swStopBtn.addEventListener("click", function() {
  if (swTimerId === null) {
    return;
  }
  swElapsed = getSwTime(); // 지금까지 잰 시간을 저장
  clearInterval(swTimerId);
  swTimerId = null;
  renderSw();
  swDisplay.classList.remove("is-running");
});

// 랩 (측정 중일 때만)
swLapBtn.addEventListener("click", function() {
  if (swTimerId === null) {
    return;
  }
  swLapCount++;
  const li = document.createElement("li");
  li.textContent = formatTime(getSwTime());
  swLapList.append(li);
  swLapInfo.textContent = `랩 ${swLapCount}개를 기록했어요.`;
});

// 초기화
swResetBtn.addEventListener("click", function() {
  clearInterval(swTimerId);
  swTimerId = null;
  swElapsed = 0;
  swLapCount = 0;
  swLapList.innerHTML = "";
  swLapInfo.textContent = swDefaultInfo;
  swDisplay.classList.remove("is-running");
  renderSw(); // 00:00
});


// =========================================
// 7. BMI 계산기
// =========================================
const bmiHeight = document.querySelector("#bmiHeight");
const bmiWeight = document.querySelector("#bmiWeight");
const bmiCalcBtn = document.querySelector("#bmiCalcBtn");
const bmiResetBtn = document.querySelector("#bmiResetBtn");
const bmiValue = document.querySelector("#bmiValue");
const bmiStatus = document.querySelector("#bmiStatus");
const bmiScale = document.querySelector("#bmiScale");

const bmiDefaultStatus = bmiStatus.textContent;

// 기준 막대 강조 지우기
function clearBmiScale() {
  bmiScale.classList.remove("has-result");
  for (let i = 0; i < bmiScale.children.length; i++) {
    bmiScale.children[i].classList.remove("is-active");
  }
}

function showBmiError(message) {
  bmiValue.textContent = "-";
  bmiStatus.textContent = message;
  bmiStatus.classList.add("is-error");
}

bmiCalcBtn.addEventListener("click", function() {
  const height = Number(bmiHeight.value);
  const weight = Number(bmiWeight.value);

  bmiStatus.classList.remove("is-error");
  clearBmiScale();

  // 1) 입력값 검사
  if (bmiHeight.value === "" || bmiWeight.value === "") {
    showBmiError("키와 체중을 모두 입력하세요.");
    return;
  }
  if (height < 50 || height > 250) {
    showBmiError("키는 cm 단위로 50~250 사이의 숫자를 입력하세요.");
    return;
  }
  if (weight < 10 || weight > 300) {
    showBmiError("체중은 kg 단위로 10~300 사이의 숫자를 입력하세요.");
    return;
  }

  // 2) BMI = 체중(kg) ÷ (키(m) × 키(m)), 소수점 첫째 자리까지
  const heightM = height / 100;
  const bmi = Number((weight / (heightM * heightM)).toFixed(1));

  // 3) 단계 나누기 (화면에 보이는 숫자 기준으로 판단)
  let level;
  let label;

  if (bmi < 18.5) {
    level = 0;
    label = "저체중";
  } else if (bmi < 23) {
    level = 1;
    label = "정상";
  } else if (bmi < 25) {
    level = 2;
    label = "비만 전단계";
  } else if (bmi < 30) {
    level = 3;
    label = "1단계 비만";
  } else if (bmi < 35) {
    level = 4;
    label = "2단계 비만";
  } else {
    level = 5;
    label = "3단계 비만";
  }

  // 4) 결과 표시
  bmiValue.textContent = bmi.toFixed(1);
  bmiStatus.textContent = `${label}에 해당해요.`;
  bmiScale.classList.add("has-result");
  bmiScale.children[level].classList.add("is-active");
});

// 초기화 버튼
bmiResetBtn.addEventListener("click", function() {
  bmiHeight.value = "";
  bmiWeight.value = "";
  bmiValue.textContent = "-";
  bmiStatus.textContent = bmiDefaultStatus;
  bmiStatus.classList.remove("is-error");
  clearBmiScale();
});


// =========================================
// 8. 준비물 체크리스트
// =========================================
const checkInput = document.querySelector("#checkInput");
const checkAddBtn = document.querySelector("#checkAddBtn");
const checkList = document.querySelector("#checkList");
const checkDeleteBtn = document.querySelector("#checkDeleteBtn");
const checkClearBtn = document.querySelector("#checkClearBtn");
const checkDone = document.querySelector("#checkDone");
const checkTotal = document.querySelector("#checkTotal");
const checkProgress = document.querySelector("#checkProgress");
const checkInfo = document.querySelector("#checkInfo");

let checkItemId = 0; // 체크박스마다 고유 id를 붙이기 위한 번호

// 전체 개수, 완료 개수, 진행 막대 갱신
function updateCheckProgress() {
  const total = checkList.querySelectorAll(".check-item").length;
  const done = checkList.querySelectorAll(".check-item.is-done").length;

  checkDone.textContent = done;
  checkTotal.textContent = total;

  if (total === 0) {
    checkProgress.max = 1;
  } else {
    checkProgress.max = total;
  }
  checkProgress.value = done;

  checkInfo.classList.remove("is-error");
  if (total === 0) {
    checkInfo.textContent = "목록이 비어 있어요. 준비물을 추가해 보세요.";
  } else if (done === total) {
    checkInfo.textContent = "모두 챙겼어요! 잘 다녀오세요 ♡";
  } else {
    checkInfo.textContent = `전체 ${total}개 중 ${done}개 완료했어요.`;
  }
}

// 항목 하나 만들기
function addCheckItem(name) {
  checkItemId++;

  // <li class="check-item">
  const li = document.createElement("li");
  li.classList.add("check-item");

  //   <label class="check"><input type="checkbox"><span>이름</span></label>
  const label = document.createElement("label");
  label.classList.add("check");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = `checkItem${checkItemId}`;

  const text = document.createElement("span");
  text.textContent = name;

  //   <button class="item-delete">삭제</button>
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.classList.add("item-delete");
  deleteBtn.textContent = "삭제";
  deleteBtn.setAttribute("aria-label", `${name} 삭제`);

  // 체크하면 완료 상태(취소선), 해제하면 원래대로
  checkbox.addEventListener("change", function() {
    if (checkbox.checked) {
      li.classList.add("is-done");
    } else {
      li.classList.remove("is-done");
    }
    updateCheckProgress();
  });

  // 삭제 버튼을 누르면 이 항목만 삭제
  deleteBtn.addEventListener("click", function() {
    li.remove();
    updateCheckProgress();
  });

  label.append(checkbox, text);
  li.append(label, deleteBtn);
  checkList.append(li);
}

// 추가 버튼
function handleCheckAdd() {
  const name = checkInput.value.trim();

  if (name === "") {
    checkInfo.textContent = "준비물 이름을 입력하세요.";
    checkInfo.classList.add("is-error");
    checkInput.focus();
    return;
  }

  addCheckItem(name);
  checkInput.value = "";
  checkInput.focus();
  updateCheckProgress();
}

checkAddBtn.addEventListener("click", handleCheckAdd);

// 엔터키로도 추가 (한글 입력 중 엔터가 두 번 처리되는 것을 막기 위해 isComposing 확인)
checkInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter" && !event.isComposing) {
    handleCheckAdd();
  }
});

// 완료 항목 삭제
checkDeleteBtn.addEventListener("click", function() {
  const doneItems = checkList.querySelectorAll(".check-item.is-done");
  for (let i = 0; i < doneItems.length; i++) {
    doneItems[i].remove();
  }
  updateCheckProgress();
});

// 모두 해제
checkClearBtn.addEventListener("click", function() {
  const items = checkList.querySelectorAll(".check-item");
  for (let i = 0; i < items.length; i++) {
    items[i].classList.remove("is-done");
    items[i].querySelector("input").checked = false;
  }
  updateCheckProgress();
});

// 처음에 기본 준비물 넣어 두기
const defaultItems = ["노트북", "충전기", "학생증", "필기구"];
for (let i = 0; i < defaultItems.length; i++) {
  addCheckItem(defaultItems[i]);
}
updateCheckProgress();
