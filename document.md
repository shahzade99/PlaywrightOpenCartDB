**1. Introduction
This guide walks you step by step through setting up a complete automated testing framework using Playwright and TypeScript, and using an AI coding agent to help generate configuration, utilities, and tests. It uses a demo project called OpenCart_Playwright as the running example, but the same approach can be adapted to other projects.

**2. Prerequisites (Manual Actions/Steps)
Before you start building the framework, install the following tools on your computer. Each one plays a specific role in the setup.

**3. Install
Node.js (latest) — https://nodejs.org/en — required to run Playwright and npm commands.
Visual Studio Code (latest) — https://code.visualstudio.com/ — the code editor you'll use throughout this guide.
Coding Agent — Claude Code / GitHub Copilot / CommandCode / OpenCode or any other AI coding agent. This is the AI assistant that will generate files for you whenever a step includes a prompt.
Why this matters: Node.js is the engine that runs everything else in this guide, VS Code is where you'll view and edit files, and the coding agent is what turns the written prompts into real code.

    Install Playwright Using the VS Code Terminal
    Open a terminal inside VS Code:

    Terminal → New Terminal

    Run:

    npm init playwright@latest
    This command downloads Playwright and walks you through a short setup wizard.


**4. Commands — place inside env_setup.bat
npm install dotenv
npm install @faker-js/faker
npm install luxon
npm install ajv csv-parse xlsx
npm install @axe-core/playwright
npm install allure-playwright
npm install -D @types/node
npx playwright install
npm install mysql2


**5. Quick Reference — What Each Package Is For
dotenv — loads settings from your .env file into your code.
@faker-js/faker — generates realistic fake test data such as names, emails, and addresses.
luxon — handles dates and times.
ajv, csv-parse, xlsx — validate JSON data and read CSV/Excel test-data files.
@axe-core/playwright — adds accessibility checks to your tests.
allure-playwright — produces the Allure report used later in this guide.
@types/node — gives TypeScript awareness of Node.js built-in features.
playwright install — downloads the actual browsers Playwright will control.
mysql2 — lets your tests connect to a MySQL database.
Run the env_setup.bat file from the terminal.

Note: You only need to run env_setup.bat once per machine, or again later if new dependencies are added to the list.

**6. XAMPP and OpenCart Installation
    1. download XAMPP Apache + MySQL+PHP+Perl https://apachefriends.org/download.html and install [deactivate UAC user access control if issue with running the XAMPP] && open Windows menu, run Xampp and start Apache and MySQL
    2. download opencart https://www.opencart.com/index.php?route=cms/download; extract teh zip file to a specific folder
    3. create database: Go to localhost/phpmyadmin => Click on New on left pane and give it a name and click on create button.
    4. Go to extracted opencart file > upload > copy all files and PASTE it to Cdrive =>XAMPP folder > htdocs > create folder opencart > paste it
    5. Go to localhost/opencart > continue > follow onpage instruction {if any page is missing then create new Text File it in the opencart folder of c drive Xampp}. Note: If you get GD and ZIP error, then open config next to Apache in XAMPP config.
    6. Go to C:// > XAMPP > htdocs > opencart and then delete install folder
    7. Admin Application localhost/opencart/admin/ && login using admin previlege && If you get notification then change Net path name from storage => storage_; admin to admin_
    8. FrontEnd Application: go to localhost/opencart/
    9. Once #7 is done, Myphp admin dashboard will show all the tables under created 'opencart' database, NOW Proceed with db Testing"

**7. Automate test cases
     * Test Case: OpenCart UI + Admin + MySQL End-to-End Customer Registration Validation
 
        * Steps:
        * 1) Register a unique customer through the frontend
        * 2) Verify the customer in the OpenCart Admin Portal
        * 3) Verify the customer record in the MySQL oc_customer table    	



**8. GIT and Git hub
    1. Initialize the directrory: git init
    2. register usernaem and email: git config --global user.name "abc" && git config --global user.email "abck@gmail.com"
    3. connect to the github repor: git remote add origin [link of github repo.git]
    4. Validate the setup: git config --list
    5. Code push and commminte
        * git add -A
        * git commit -m "comment"
        * git push -u origin master for the first push, git push afterwards
    6. If branching error: git checkout [branchName] and then run #5            	**