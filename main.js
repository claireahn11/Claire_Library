class MainHeader extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                header {
                    background-color: var(--primary-color);
                    color: white;
                    padding: 1rem;
                    text-align: center;
                    box-shadow: var(--shadow);
                }
                h1 {
                    margin: 0;
                    font-size: 1.5rem;
                }
            </style>
            <header>
                <h1>Fitness & Health Tracker</h1>
            </header>
        `;
    }
}

class MainFooter extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    text-align: center;
                    padding: 1rem;
                    margin-top: 2rem;
                    font-size: 0.9rem;
                    color: #777;
                }
            </style>
            <footer>
                <p>&copy; 2024 Fitness & Health Tracker. All rights reserved.</p>
            </footer>
        `;
    }
}

class DailySummary extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                .summary-card {
                    background-color: var(--card-background);
                    border-radius: 15px;
                    box-shadow: var(--shadow);
                    padding: 25px;
                    text-align: center;
                }
                h2 {
                    color: var(--primary-color);
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                 h2 i {
                    margin-right: 10px;
                    font-size: 1.5rem;
                }
            </style>
            <div class="summary-card">
                <h2><i class="fas fa-chart-line"></i>Daily Summary</h2>
                <p>Calories Burned: <strong id="calories">0</strong> kcal</p>
                <p>Active Minutes: <strong id="minutes">0</strong> min</p>
            </div>
        `;

        this.caloriesElement = this.shadowRoot.getElementById("calories");
        this.minutesElement = this.shadowRoot.getElementById("minutes");

        document.addEventListener("activity-logged", (event) => {
            this.updateSummary(event.detail.duration);
        });
    }

    updateSummary(duration) {
        const currentCalories = parseInt(this.caloriesElement.textContent);
        const currentMinutes = parseInt(this.minutesElement.textContent);
        // Assuming 5 calories burned per minute of activity
        this.caloriesElement.textContent = currentCalories + duration * 5;
        this.minutesElement.textContent = currentMinutes + duration;
    }
}

class ActivityTracker extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                .activity-card {
                    background-color: var(--card-background);
                    border-radius: 15px;
                    box-shadow: var(--shadow);
                    padding: 25px;
                }
                h2 {
                    color: var(--primary-color);
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                }
                h2 i {
                    margin-right: 10px;
                    font-size: 1.5rem;
                }
                input[type="text"], input[type="number"] {
                    width: calc(100% - 24px);
                    padding: 12px;
                    margin-bottom: 15px;
                    border: 1px solid #ced4da;
                    border-radius: 8px;
                }
                button {
                    background-image: linear-gradient(to right, #007BFF, #0056b3);
                    color: white;
                    padding: 12px 20px;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    width: 100%;
                }
                 #activity-list {
                    list-style: none;
                    padding: 0;
                    margin-top: 20px;
                }

                #activity-list li {
                    background-color: #f1f3f5;
                    padding: 10px 15px;
                    border-radius: 8px;
                    margin-bottom: 10px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    font-weight: 500;
                }
            </style>
            <div class="activity-card">
                <h2><i class="fas fa-running"></i>Log an Activity</h2>
                <form id="activity-form">
                    <input type="text" id="activity-name" placeholder="Activity (e.g., Running)" required>
                    <input type="number" id="activity-duration" placeholder="Duration (minutes)" required>
                    <button>Log</button>
                </form>
                <ul id="activity-list"></ul>
            </div>
        `;

        this.form = this.shadowRoot.getElementById("activity-form");
        this.activityNameInput = this.shadowRoot.getElementById("activity-name");
        this.activityDurationInput = this.shadowRoot.getElementById("activity-duration");
        this.activityList = this.shadowRoot.getElementById("activity-list");

        this.form.addEventListener("submit", (e) => {
            e.preventDefault();
            const activityName = this.activityNameInput.value;
            const activityDuration = parseInt(this.activityDurationInput.value);

            if (activityName && activityDuration > 0) {
                this.logActivity(activityName, activityDuration);
                this.form.reset();
            }
        });
    }

    logActivity(name, duration) {
        const event = new CustomEvent("activity-logged", {
            bubbles: true,
            composed: true,
            detail: {
                name: name,
                duration: duration,
            },
        });
        this.dispatchEvent(event);

        const listItem = document.createElement("li");
        listItem.innerHTML = `<span>${name}</span> <span>${duration} min</span>`;
        this.activityList.appendChild(listItem);
    }
}

class HealthMetrics extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: "open" });
        this.shadowRoot.innerHTML = `
            <style>
                .health-card {
                    background-color: var(--card-background);
                    border-radius: 15px;
                    box-shadow: var(--shadow);
                    padding: 25px;
                }
                h2 {
                    color: var(--primary-color);
                    font-weight: 600;
                    display: flex;
                    align-items: center;
                }
                h2 i {
                    margin-right: 10px;
                    font-size: 1.5rem;
                }
            </style>
            <div class="health-card">
                <h2><i class="fas fa-heartbeat"></i>Health Metrics</h2>
                <p>Weight: <strong>70 kg</strong></p>
                <p>Sleep: <strong>8 hours</strong></p>
            </div>
        `;
    }
}

customElements.define("main-header", MainHeader);
customElements.define("main-footer", MainFooter);
customElements.define("daily-summary", DailySummary);
customElements.define("activity-tracker", ActivityTracker);
customElements.define("health-metrics", HealthMetrics);
