function addExam() {
    const examName = document.getElementById('examName').value.trim();
    const examDate = document.getElementById('examDate').value;
    const topics = document.getElementById('topics').value.split(',').map(t => t.trim());
    const subtopics = document.getElementById('subtopics').value.split(',').map(s => s.trim());
    const timeTopic = document.getElementById('timeTopic').value;
    const timeSubtopic = document.getElementById('timeSubtopic').value;

    if (!examName || !examDate || topics.length === 0) {
        alert("Please fill all required fields.");
        return;
    }

    const plan = {
        id: Date.now(),
        examName,
        examDate,
        topics,
        subtopics,
        timeTopic,
        timeSubtopic
    };

    let plans = JSON.parse(localStorage.getItem('studyPlans')) || [];
    plans.push(plan);
    localStorage.setItem('studyPlans', JSON.stringify(plans));

    alert("Study Plan Added!");
    generateFlowchart(plan);
}

function generateFlowchart(plan) {
    const output = document.getElementById('output');
    output.innerHTML = `<h2>${plan.examName} - ${plan.examDate}</h2><div class="flowchart"></div>`;
    const flowDiv = output.querySelector('.flowchart');

    plan.topics.forEach(topic => {
        let topicItem = document.createElement('div');
        topicItem.className = 'flow-item';
        topicItem.innerHTML = `<strong>Topic:</strong> ${topic} <br>Time: ${plan.timeTopic}`;
        flowDiv.appendChild(topicItem);

        plan.subtopics.forEach(sub => {
            let subItem = document.createElement('div');
            subItem.className = 'flow-item';
            subItem.innerHTML = `<em>Sub-topic:</em> ${sub} <br>Time: ${plan.timeSubtopic}`;
            flowDiv.appendChild(subItem);
        });
    });
}

function showPreviousPlans() {
    const output = document.getElementById('output');
    output.innerHTML = "<h2>Previous Study Plans</h2>";
    let plans = JSON.parse(localStorage.getItem('studyPlans')) || [];

    if (plans.length === 0) {
        output.innerHTML += "<p>No plans found.</p>";
        return;
    }

    plans.forEach(plan => {
        let card = document.createElement('div');
        card.className = 'plan-card';
        card.innerHTML = `
            <strong>${plan.examName}</strong> - ${plan.examDate}<br>
            Topics: ${plan.topics.join(', ')}<br>
            Subtopics: ${plan.subtopics.join(', ')}<br>
            <button class="delete-btn" onclick="deletePlan(${plan.id})">Delete</button>
        `;
        output.appendChild(card);
    });
}

function deletePlan(id) {
    let plans = JSON.parse(localStorage.getItem('studyPlans')) || [];
    plans = plans.filter(p => p.id !== id);
    localStorage.setItem('studyPlans', JSON.stringify(plans));
    alert("Plan Deleted");
    showPreviousPlans();
}
